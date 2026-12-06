import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ActivityArtifact, ActivityItem } from '../data/portfolioData';
import { LiveArtifactPreview } from './LiveArtifactPreview';
import { LightboxImage } from './MediaLightbox';

interface BookReaderModalProps {
  activity: ActivityItem;
  onClose: () => void;
  onPageTurn: () => void;
  onInspectImages: (images: LightboxImage[], startIndex: number) => void;
}

export const BookReaderModal: React.FC<BookReaderModalProps> = ({
  activity,
  onClose,
  onPageTurn,
  onInspectImages,
}) => {
  const [spreadIndex, setSpreadIndex] = useState(0);

  // Build artifact spreads (2 spreads if multi-image or separate documentation; 1+ artifact spreads)
  const artifactSpreads: ActivityArtifact[][] = [];
  if (activity.artifacts.length > 0) {
    // Group up to 2 artifacts per spread if images, or 1 per spread if heavy embed/PDF
    let buffer: ActivityArtifact[] = [];
    activity.artifacts.forEach((art) => {
      if (art.kind === 'pdf' || art.kind === 'google-slides' || art.kind === 'google-drive' || art.kind === 'external-app' || art.kind === 'image-pair') {
        if (buffer.length > 0) {
          artifactSpreads.push(buffer);
          buffer = [];
        }
        artifactSpreads.push([art]);
      } else {
        buffer.push(art);
        if (buffer.length === 2) {
          artifactSpreads.push(buffer);
          buffer = [];
        }
      }
    });
    if (buffer.length > 0) artifactSpreads.push(buffer);
  }

  const totalSpreads = 1 + artifactSpreads.length;

  const goSpread = (next: number) => {
    const clamped = Math.max(0, Math.min(totalSpreads - 1, next));
    if (clamped !== spreadIndex) {
      setSpreadIndex(clamped);
      onPageTurn();
    }
  };

  useEffect(() => {
    setSpreadIndex(0);
  }, [activity.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goSpread(spreadIndex + 1);
      if (e.key === 'ArrowLeft') goSpread(spreadIndex - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const allImages: LightboxImage[] = [];
  activity.artifacts.forEach((art) => {
    if (art.kind === 'image') {
      allImages.push({ src: art.src, caption: art.caption });
    } else if (art.kind === 'image-pair') {
      allImages.push({ src: art.beforeSrc, caption: `${art.beforeLabel} — ${art.caption}` });
      allImages.push({ src: art.afterSrc, caption: `${art.afterLabel} — ${art.caption}` });
    }
  });

  const currentArtifacts = spreadIndex > 0 ? artifactSpreads[spreadIndex - 1] : [];
  const hasIframeOnSpread = currentArtifacts.some(
    (art) =>
      art.kind === 'pdf' ||
      art.kind === 'google-slides' ||
      art.kind === 'google-drive' ||
      art.kind === 'external-app'
  );
  const pageClass = hasIframeOnSpread ? 'book-page' : 'book-page book-page--animated';

  return (
    <div
      className="reader-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activity.title}
      onClick={onClose}
    >
      <div className="book-spread" onClick={(e) => e.stopPropagation()} key={`spread-${activity.id}-${spreadIndex}`}>
        {spreadIndex === 0 ? (
          <>
            {/* Spread 0 Left: Frontispiece Title Page */}
            <div className={`${pageClass} book-page--left`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: 'auto 0' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--paper-muted)',
                  }}
                >
                  Volume {activity.roman} · {activity.category}
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 'clamp(2rem, 3.2vw, 2.85rem)',
                    lineHeight: 1.04,
                    margin: 0,
                    color: 'var(--paper-ink)',
                  }}
                >
                  {activity.title}
                </h2>
                <div style={{ width: '56px', height: '1px', background: 'var(--paper-border)' }} />
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--paper-muted)' }}>
                  Rubie A. Quintin · BTLED-HE · University of Camarines Norte
                </p>
              </div>
              <div className="book-folio">
                <span>PCK 2 — TTL 1</span>
                <span>p. 01</span>
              </div>
            </div>

            {/* Spread 0 Right: Narrative Overview & Metadata */}
            <div className={pageClass}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--paper-muted)',
                  }}
                >
                  Activity Reflection &amp; Notes
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '1.04rem',
                    lineHeight: 1.78,
                    color: 'var(--paper-ink)',
                  }}
                >
                  {activity.description}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gap: '10px',
                    padding: '14px',
                    borderRadius: '12px',
                    border: '1px solid var(--paper-border)',
                    background: 'rgba(255,255,255,0.45)',
                    fontSize: '0.84rem',
                  }}
                >
                  <div>
                    <strong>Category:</strong> {activity.category}
                  </div>
                  <div>
                    <strong>Evidence:</strong> {activity.formatLabel}
                  </div>
                  <div>
                    <strong>Focus:</strong> {activity.focusTag}
                  </div>
                </div>
              </div>

              <div className="book-folio">
                <span>Turn page for artifact evidence</span>
                <span>p. 02</span>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Artifact Spread Left */}
            <div className={`${pageClass} book-page--left`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--paper-muted)',
                  }}
                >
                  Volume {activity.roman} · Artifact Plate
                </span>
                {currentArtifacts.map((art, idx) => {
                  if (art.kind === 'image') {
                    const imgIndex = Math.max(
                      0,
                      allImages.findIndex((i) => i.src === art.src)
                    );
                    return (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div
                          className="paper-photo-mat"
                          onClick={() => onInspectImages(allImages, imgIndex)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') onInspectImages(allImages, imgIndex);
                          }}
                        >
                          <img src={art.src} alt={art.alt} />
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--paper-muted)' }}>
                          {art.caption}
                        </div>
                      </div>
                    );
                  }
                  if (art.kind === 'image-pair') {
                    return (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div
                          style={{
                            fontSize: '0.76rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: 'var(--paper-muted)',
                          }}
                        >
                          {art.beforeLabel}
                        </div>
                        <div
                          className="paper-photo-mat"
                          onClick={() => onInspectImages(allImages, 0)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') onInspectImages(allImages, 0);
                          }}
                        >
                          <img src={art.beforeSrc} alt={art.beforeLabel} />
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontStyle: 'italic',
                          fontSize: '1.85rem',
                          margin: 0,
                          fontWeight: 400,
                        }}
                      >
                        {art.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.65, color: 'var(--paper-muted)' }}>
                        {activity.description}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="book-folio">
                <span>{activity.category}</span>
                <span>p. {String(spreadIndex * 2 + 1).padStart(2, '0')}</span>
              </div>
            </div>

            {/* Artifact Spread Right */}
            <div className={pageClass}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {currentArtifacts.map((art, idx) => {
                  if (art.kind === 'image-pair') {
                    return (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div
                          style={{
                            fontSize: '0.76rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            color: 'var(--paper-muted)',
                          }}
                        >
                          {art.afterLabel}
                        </div>
                        <div
                          className="paper-photo-mat"
                          onClick={() => onInspectImages(allImages, 1)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') onInspectImages(allImages, 1);
                          }}
                        >
                          <img src={art.afterSrc} alt={art.afterLabel} />
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--paper-muted)' }}>
                          {art.caption}
                        </div>
                      </div>
                    );
                  }
                  if (art.kind === 'image') {
                    if (idx === 0 && currentArtifacts.length === 1) {
                      return (
                        <div key={idx} style={{ margin: 'auto 0', display: 'grid', gap: '12px' }}>
                          <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--paper-muted)' }}>
                            Archival Caption
                          </div>
                          <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.55rem', lineHeight: 1.3 }}>
                            {art.caption}
                          </p>
                          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--paper-muted)', lineHeight: 1.65 }}>
                            Click the photograph on the left page to inspect the full-resolution image.
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }
                  return (
                    <LiveArtifactPreview
                      key={idx}
                      artifacts={[art]}
                      compact={false}
                      onInspectImages={onInspectImages}
                    />
                  );
                })}
              </div>
              <div className="book-folio">
                <span>Colophon · Rubie A. Quintin</span>
                <span>p. {String(spreadIndex * 2 + 2).padStart(2, '0')}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="book-reader-bar" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="ghost-pill"
          disabled={spreadIndex === 0}
          style={{ opacity: spreadIndex === 0 ? 0.45 : 1 }}
          onClick={() => goSpread(spreadIndex - 1)}
        >
          <ChevronLeft size={16} /> Previous
        </button>

        <span style={{ color: '#F7EFE2', fontSize: '0.82rem' }}>
          Spread {spreadIndex + 1} of {totalSpreads}
        </span>

        <button
          type="button"
          className="ghost-pill"
          disabled={spreadIndex >= totalSpreads - 1}
          style={{ opacity: spreadIndex >= totalSpreads - 1 ? 0.45 : 1 }}
          onClick={() => goSpread(spreadIndex + 1)}
        >
          Next <ChevronRight size={16} />
        </button>

        <button type="button" className="cta-pill" onClick={onClose}>
          <X size={15} /> Close Book
        </button>
      </div>
    </div>
  );
};
