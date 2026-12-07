import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface AmbientVideoHeroBackdropProps {
  mp4Src: string;
  webmSrc?: string;
  posterSrc: string;
  alt: string;
  accentColor?: 'cyan' | 'emerald' | 'orange' | 'violet';
  opacity?: number;
}

const ACCENT_GRADIENTS: Record<NonNullable<AmbientVideoHeroBackdropProps['accentColor']>, string> = {
  cyan: 'radial-gradient(circle at 70% 35%, rgba(0, 212, 255, 0.16) 0%, transparent 62%)',
  emerald: 'radial-gradient(circle at 70% 35%, rgba(0, 255, 157, 0.14) 0%, transparent 62%)',
  orange: 'radial-gradient(circle at 70% 35%, rgba(255, 94, 0, 0.16) 0%, transparent 62%)',
  violet: 'radial-gradient(circle at 70% 35%, rgba(138, 43, 226, 0.16) 0%, transparent 62%)',
};

/**
 * Reusable subtle ambient background video + poster fallback for page hero sections.
 * Respects prefers-reduced-motion and defers video playback until intersecting the viewport.
 */
const AmbientVideoHeroBackdrop: React.FC<AmbientVideoHeroBackdropProps> = ({
  mp4Src,
  webmSrc,
  posterSrc,
  alt,
  accentColor = 'cyan',
  opacity = 0.45,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <img
        src={posterSrc}
        alt={alt}
        loading="eager"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          opacity,
          filter: 'saturate(1.05)',
        }}
      />

      {!prefersReducedMotion && shouldLoad && !isMobile && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: videoReady ? opacity : 0,
            transition: 'opacity 0.7s ease',
          }}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={mp4Src} type="video/mp4" />
        </video>
      )}

      {/* Subtle accent glow & readability scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: ACCENT_GRADIENTS[accentColor],
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(6,8,12,0.72) 0%, rgba(6,8,12,0.52) 48%, rgba(10,10,10,0.96) 100%)',
        }}
      />
    </div>
  );
};

export default AmbientVideoHeroBackdrop;
