import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AUTHOR_GALLERY_PHOTOS } from '../data/portfolioData';
import { LightboxImage } from './MediaLightbox';

interface Author3DCarouselProps {
  onInspectImages: (images: LightboxImage[], startIndex: number) => void;
}

export const Author3DCarousel: React.FC<Author3DCarouselProps> = ({ onInspectImages }) => {
  const [autoSpin, setAutoSpin] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [radius, setRadius] = useState(310);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angleRef = useRef(0);
  const dragRef = useRef<{ active: boolean; startX: number; startAngle: number; moved: boolean }>({
    active: false,
    startX: 0,
    startAngle: 0,
    moved: false,
  });

  const count = AUTHOR_GALLERY_PHOTOS.length;
  const stepDeg = 360 / count;

  const lightboxList: LightboxImage[] = AUTHOR_GALLERY_PHOTOS.map((p) => ({
    src: p.src,
    caption: `${p.title} — ${p.context}`,
  }));

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 680 ? 225 : 325);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (autoSpin && !isHovering && !dragRef.current.active && !reducedMotion) {
        angleRef.current = (angleRef.current - dt * 16) % 360;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateX(-5deg) rotateY(${angleRef.current.toFixed(2)}deg)`;
      }

      // Gentle vertical floating wave on each framed portrait
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const floatY = reducedMotion ? 0 : Math.sin(now * 0.0016 + i * 0.9) * 6;
        el.style.transform = `rotateY(${i * stepDeg}deg) translateZ(${radius}px) translateY(${floatY.toFixed(2)}px)`;
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [autoSpin, isHovering, radius, stepDeg]);

  const nudge = (dir: number) => {
    angleRef.current += dir * stepDeg;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startAngle: angleRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) dragRef.current.moved = true;
    angleRef.current = dragRef.current.startAngle + dx * 0.35;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section className="carousel-section glass-panel" aria-label="3D photo gallery of Rubie and classmates">
      <div className="carousel-header">
        <div>
          <span
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              display: 'block',
            }}
          >
            3D Auto-Rotating Gallery · {count} People Moments
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)',
              margin: '4px 0 0',
            }}
          >
            Moments in Frame
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => nudge(1)}
            aria-label="Rotate gallery left"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="ghost-pill"
            onClick={() => setAutoSpin((s) => !s)}
            aria-pressed={autoSpin}
          >
            {autoSpin ? <Pause size={14} /> : <Play size={14} />}
            {autoSpin ? 'Auto-Spin ON' : 'Paused'}
          </button>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => nudge(-1)}
            aria-label="Rotate gallery right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        className="carousel-stage"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          handlePointerUp();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div ref={ringRef} className="carousel-ring">
          {AUTHOR_GALLERY_PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="carousel-card"
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${photo.title}`}
              onClick={() => {
                if (!dragRef.current.moved) {
                  onInspectImages(lightboxList, idx);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onInspectImages(lightboxList, idx);
              }}
            >
              <div className="carousel-card__face">
                <img src={photo.src} alt={`${photo.title} — ${photo.context}`} draggable={false} />
                <div className="carousel-card__meta">
                  <div className="carousel-card__title">{photo.title}</div>
                  <div className="carousel-card__ctx">{photo.context}</div>
                </div>
              </div>
              <div className="carousel-card__back" aria-hidden="true">
                <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.35rem' }}>
                  RQ · PCK 2
                </span>
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.72 }}>
                  Moments in Frame
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
