'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
type MediaFrameProps = {
  src?: string;
  poster?: string;
  mobileSrc?: string;
  mobilePoster?: string;
  alt: string;
  caption?: string;
  ratio?: 'video' | 'square' | 'portrait' | 'wide';
  className?: string;
  fallbackLabel?: string;
  frameless?: boolean;
};

const ratioMap = {
  video: 'aspect-video',
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  wide: 'aspect-[16/7]',
};

export default function MediaFrame({
  src,
  poster,
  mobileSrc,
  mobilePoster,
  alt,
  caption,
  ratio = 'video',
  className = '',
  fallbackLabel = 'Placeholder',
  frameless = false,
}: MediaFrameProps) {
  const frameRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideo = !!src && src.endsWith('.mp4');
  const figureClassName = frameless
    ? className
    : `luxury-outline glass-panel overflow-hidden rounded-[2.2rem] ${className}`;

  useEffect(() => {
    const video = videoRef.current;
    if (!isVideo || !video) return;

    const mobile = window.matchMedia('(max-width: 1023px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let nearViewport = false;
    let visible = false;
    const syncPlayback = () => {
      if (nearViewport && !reducedMotion.matches) {
        const nextSrc = mobile.matches && mobileSrc ? mobileSrc : src!;
        if (video.getAttribute('src') !== nextSrc) {
          video.src = nextSrc;
          video.load();
        }
      }
      if (visible && !document.hidden && !reducedMotion.matches) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const syncMedia = () => {
      video.poster = (mobile.matches && mobilePoster ? mobilePoster : poster) ?? '';
      syncPlayback();
    };
    const preloadObserver = new IntersectionObserver(([entry]) => {
      nearViewport = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: '300px 0px' });
    const playbackObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) nearViewport = true;
      syncPlayback();
    });
    syncMedia();
    preloadObserver.observe(video);
    playbackObserver.observe(video);
    mobile.addEventListener('change', syncMedia);
    reducedMotion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
      mobile.removeEventListener('change', syncMedia);
      reducedMotion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [isVideo, src, mobileSrc, poster, mobilePoster]);

  return (
    <figure ref={frameRef} className={figureClassName}>
      <div
        className={`relative ${mobileSrc ? 'aspect-[1250/1920] lg:aspect-video' : ratioMap[ratio]} ${frameless ? 'bg-transparent' : 'bg-[radial-gradient(circle_at_top,rgba(201,162,77,0.18),transparent_35%),linear-gradient(180deg,#121212,#050505)]'}`}
      >
        {src ? (
          isVideo ? (
            <video
              ref={videoRef}
              className="h-full w-full object-contain"
              preload="none"
              muted
              loop
              playsInline
              poster={poster}
              aria-label={alt}
            />
          ) : (
            <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          )
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="space-y-4 px-6 text-center">
              <p className="text-[11px] uppercase tracking-[0.42em] text-[#ddb25f]">{fallbackLabel}</p>
              <p className="max-w-xs text-sm leading-7 text-white/55">{alt}</p>
            </div>
          </div>
        )}
        {!frameless ? <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5" /> : null}
        {!frameless ? (
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        ) : null}
      </div>
      {!frameless && caption ? (
        <figcaption className="px-6 py-4 text-[10px] uppercase tracking-[0.28em] text-white/42">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
