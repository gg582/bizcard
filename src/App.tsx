import { useCallback, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { RefreshCw } from 'lucide-react';
import { ProfileCard } from '@/components/ProfileCard';
import { useGithub } from '@/hooks/useGithub';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function App() {
  const { github, status, error, retry } = useGithub();
  const [revealed, setRevealed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  const startRef = useRef({ x: 0, y: 0 });
  const dragOriginRef = useRef(false);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const progressRef = useRef(0);
  const progress = dragging ? dragProgress : revealed ? 1 : 0;

  const snapTo = useCallback((next: boolean) => {
    setRevealed(next);
    setDragProgress(next ? 1 : 0);
    progressRef.current = next ? 1 : 0;
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    startRef.current = { x: event.clientX, y: event.clientY };
    dragOriginRef.current = revealed;
    draggingRef.current = true;
    movedRef.current = false;
    progressRef.current = revealed ? 1 : 0;
    setDragProgress(revealed ? 1 : 0);
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!draggingRef.current) return;
    const deltaX = event.clientX - startRef.current.x;
    const deltaY = event.clientY - startRef.current.y;
    if (Math.hypot(deltaX, deltaY) > 7) movedRef.current = true;

    const distance = Math.min(380, Math.max(180, window.innerWidth * 0.35));
    const nextProgress = dragOriginRef.current
      ? 1 - clamp(-deltaX / distance)
      : clamp(deltaX / distance);
    progressRef.current = nextProgress;
    setDragProgress(nextProgress);
  };

  const finishDrag = (event: PointerEvent<HTMLAnchorElement>, cancelled = false) => {
    if (!draggingRef.current) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!cancelled && movedRef.current) {
      setRevealed(dragOriginRef.current ? progressRef.current >= 0.62 : progressRef.current >= 0.38);
    }
    draggingRef.current = false;
    progressRef.current = 0;
    setDragging(false);
    setDragProgress(0);
  };

  const handleAvatarClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    window.open(github.profileUrl, '_blank', 'noopener,noreferrer');
  };

  const handleAvatarKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
    if (event.key === ' ' || (event.key === 'ArrowRight' && !revealed) || (event.key === 'ArrowLeft' && revealed)) {
      event.preventDefault();
      snapTo(!revealed);
    }
  };

  return (
    <div className={`site-shell ${revealed ? 'is-about' : ''}`}>
      <a className="skip-link" href="#profile-stage">프로필로 바로가기</a>
      <main
        id="profile-stage"
        className={`profile-stage ${revealed ? 'is-revealed' : ''}`}
        tabIndex={-1}
        data-progress={progress.toFixed(2)}
      >
        <ProfileCard
          github={github}
          progress={progress}
          dragging={dragging}
          active={!revealed}
          revealed={revealed}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => finishDrag(event)}
          onPointerCancel={(event) => finishDrag(event, true)}
          onAvatarClick={handleAvatarClick}
          onAvatarKeyDown={handleAvatarKeyDown}
        />
      </main>
      {status === 'fallback' && (
        <button className="github-retry" type="button" onClick={retry} title={error}>
          <RefreshCw size={16} aria-hidden="true" />
          GitHub 연동 다시 시도
        </button>
      )}
    </div>
  );
}
