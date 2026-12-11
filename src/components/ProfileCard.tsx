import type { CSSProperties, DragEvent, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { ArrowUpRight, Mail, Star } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { about, contact, interests, profile } from '@/lib/content';
import type { GithubProfile } from '@/types/content';
import { ProfileImage } from './ProfileImage';

interface ProfileCardProps {
  github: GithubProfile;
  progress: number;
  dragging: boolean;
  active: boolean;
  revealed: boolean;
  onPointerDown: (event: PointerEvent<HTMLAnchorElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLAnchorElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLAnchorElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLAnchorElement>) => void;
  onAvatarClick: (event: MouseEvent<HTMLAnchorElement>) => void;
  onAvatarKeyDown: (event: KeyboardEvent<HTMLAnchorElement>) => void;
}

const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;

export function ProfileCard({
  github,
  progress,
  dragging,
  active,
  revealed,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onAvatarClick,
  onAvatarKeyDown,
}: ProfileCardProps) {
  const [aboutLead, ...aboutContinuation] = about.body.trim().split(/\n\s*\n/);
  const pinkProse = [...aboutContinuation, contact.body.trim()].filter(Boolean).join('\n\n');
  const turn = Math.sin(progress * Math.PI);
  const sceneStyle: CSSProperties = { transform: `rotate(${turn * 10}deg) scale(${1 + turn * 0.6})` };
  const profileGeometryStyle: CSSProperties = { opacity: 1 - progress };
  const aboutGeometryStyle: CSSProperties = { opacity: progress };
  const profileContentStyle: CSSProperties = {
    opacity: (1 - progress) ** 2,
    visibility: progress === 1 ? 'hidden' : 'visible',
    pointerEvents: 'none',
  };
  const aboutContentStyle: CSSProperties = {
    opacity: progress ** 2,
    visibility: progress === 0 ? 'hidden' : 'visible',
    pointerEvents: 'none',
  };
  const avatarStyle = {
    left: `${lerp(12, 12, progress)}%`,
    top: `${lerp(9, 8, progress)}%`,
    width: `${lerp(17, 24, progress)}vmin`,
    aspectRatio: '1',
    '--avatar-left-mobile': `${lerp(10, 38, progress)}%`,
    '--avatar-top-mobile': `${lerp(4.5, 5, progress)}%`,
    '--avatar-size-mobile': '22vw',
    '--avatar-left-tablet': `${lerp(14, 38, progress)}%`,
    '--avatar-top-tablet': `${lerp(7, 5, progress)}%`,
    '--avatar-size-tablet': '16vw',
  } as CSSProperties;

  return (
    <article className={`scene profile-card ${dragging ? 'is-dragging' : ''}`} style={sceneStyle} data-testid="profile-card">
      <svg className="scene-art" viewBox="0 0 565 415" preserveAspectRatio="none" aria-hidden="true">
        <g className="profile-geometry" opacity={1 - progress}>
          <path className="outer-plane" d="M0 0H565V415H0Z" />
          <path className="location-plane" d="M191 54L565 20V122L201 140Z" />
          <path className="skills-plane" d="M201 140L565 110V200L197 204Z" />
          <path className="contact-upper-plane" d="M340 204L565 170V260L455 294Z" />
          <path className="contact-lower-plane" d="M455 294L534 260L565 250V415H430L430 390Z" />
          <path className="maintainer-plane" d="M0 277L340 284L195 386L0 415Z" />
          <path className="company-plane" d="M193 205L340 204L340 284L195 280Z" />
          <path className="sunburst-card sunburst-card-one" d="M340 204L455 294L370 330L260 278Z" />
          <path className="sunburst-card sunburst-card-two" d="M455 294L430 390L330 380L370 330Z" />
          <path className="contact-outline" d="M482 286C512 272 553 276 565 298V415H446C434 370 446 310 482 286Z" />
        </g>
        <g className="about-geometry" opacity={progress}>
          <path className="about-paper" d="M0 0H565V415H0Z" />
          <path className="about-purple-plane about-desktop-geometry" d="M337.8 149.3L565 415H218.4Z" />
          <path className="about-main-diagonal about-desktop-geometry" d="M337.8 149.3L565 415" />
          <path className="about-purple-plane about-mobile-geometry" d="M337.8 282L565 415H300Z" />
          <path className="about-main-diagonal about-mobile-geometry" d="M337.8 282L565 415" />
        </g>
      </svg>

      <div className="identity-disc" style={profileGeometryStyle} aria-hidden="true" />
      <div className="about-mint-disc" style={aboutGeometryStyle} aria-hidden="true" />

      <a
        className="scene-avatar avatar-drag-handle"
        style={avatarStyle}
        href={github.profileUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${github.name} GitHub 프로필 열기. 드래그하거나 스페이스 바로 화면을 전환합니다.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onClick={onAvatarClick}
        onKeyDown={onAvatarKeyDown}
        onDragStart={(event: DragEvent) => event.preventDefault()}
        data-testid="avatar-drag"
      >
        <ProfileImage src={github.avatarUrl} name={github.name} />
        <span className="avatar-corner" aria-hidden="true" style={{ opacity: 1 - progress }}><ArrowUpRight size={20} /></span>
      </a>

      <div className="profile-content" style={profileContentStyle} aria-hidden={!active}>
        <span className="avatar-hint" aria-hidden="true" data-testid="drag-hint">Drag to see more... →</span>
        <div className="scene-name"><h1>{github.name}</h1><p>{profile.role}</p></div>
        <p className="company-line">{github.company}</p>
        <section className="scene-location" aria-label="활동 지역"><span>BASED ON</span><strong>{profile.location}</strong></section>
        <section className="scene-skills" aria-label="주요 기술"><span>WORKING WITH</span><ul>{profile.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>
        <div className="scene-maintainer"><span>PUBLIC REPOSITORIES</span><h2>Maintainer of</h2></div>
        <div className="scene-repositories">
          {github.repositories.slice(0, 3).map((repository, index) => (
            <a
              className={`scene-repository repository-link ${index === 0 ? 'scene-repository-featured' : `scene-repository-${index}`}`}
              href={repository.url}
              target="_blank"
              rel="noreferrer"
              key={repository.url}
              tabIndex={active ? 0 : -1}
              title={repository.description}
            >
              <span className="repository-name">{repository.name}<ArrowUpRight size={16} aria-hidden="true" /></span>
              <span className="repository-meta">
                {repository.language && <span>{repository.language}</span>}
                {typeof repository.stars === 'number' && <span className="repository-stars"><Star size={12} aria-hidden="true" />{repository.stars}</span>}
              </span>
            </a>
          ))}
        </div>
        <a className="scene-contact" href={`mailto:${profile.email}`} aria-label={`${profile.email}로 이메일 작성하기`} tabIndex={active ? 0 : -1}>
          <Mail size={30} strokeWidth={2.1} aria-hidden="true" />
        </a>
      </div>

      <div className="about-card about-content" style={aboutContentStyle} aria-hidden={!revealed} data-testid="about-card">
        <span className="about-drag-hint" aria-hidden="true">← Drag to profile...</span>
        <div className="about-copy"><h1>{about.title}</h1><div className="about-prose"><Markdown remarkPlugins={[remarkGfm]}>{aboutLead}</Markdown></div></div>
        <section className="about-interests" aria-labelledby="interests-title">
          <h2 id="interests-title">{interests.title}</h2>
          <ul>{interests.items.map((item) => <li key={item}><ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" /><span>{item}</span></li>)}</ul>
        </section>
        <div className="about-notes" aria-label="추가 소개">
          <Markdown remarkPlugins={[remarkGfm]}>{pinkProse}</Markdown>
        </div>
        <section className="about-contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{contact.title}</h2>
          <a href={`mailto:${profile.email}`} tabIndex={revealed ? 0 : -1}>{contact.label}</a>
        </section>
        <p className="about-aside">{about.aside}</p>
      </div>
    </article>
  );
}
