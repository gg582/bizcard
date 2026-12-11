import { useState } from 'react';

interface ProfileImageProps {
  src: string;
  name: string;
  className?: string;
}

export function ProfileImage({ src, name, className = '' }: ProfileImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const loaded = loadedSrc === src;
  const failed = failedSrc === src;
  const initials = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();

  if (failed) {
    return <span className={`avatar-fallback ${className}`} role="img" aria-label={`${name}의 프로필 이니셜`}>{initials}</span>;
  }

  return (
    <>
      {!loaded && <span className={`avatar-fallback avatar-loading ${className}`} aria-hidden="true">{initials}</span>}
      <img
        className={`avatar-image ${loaded ? 'is-loaded' : ''} ${className}`}
        src={src}
        alt={`${name}의 GitHub 프로필 사진`}
        draggable={false}
        onLoad={() => { setFailedSrc(null); setLoadedSrc(src); }}
        onError={() => setFailedSrc(src)}
      />
    </>
  );
}
