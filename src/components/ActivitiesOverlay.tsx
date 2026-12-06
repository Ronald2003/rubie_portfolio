import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, ChevronDown, ChevronUp, List, X } from 'lucide-react';
import { ACTIVITIES, ActivityItem } from '../data/portfolioData';
import { LiveArtifactPreview } from './LiveArtifactPreview';
import { LightboxImage } from './MediaLightbox';

interface ActivitiesOverlayProps {
  activeIndex: number;
  isBookOpen: boolean;
  onSelectIndex: (idx: number) => void;
  onOpenBook: (activityId: number) => void;
  onInspectImages: (images: LightboxImage[], startIndex: number) => void;
}

export const ActivitiesOverlay: React.FC<ActivitiesOverlayProps> = ({
  activeIndex,
  isBookOpen,
  onSelectIndex,
  onOpenBook,
  onInspectImages,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const current: ActivityItem = ACTIVITIES[activeIndex] ?? ACTIVITIES[0];
  const total = ACTIVITIES.length;

  const stepPrev = () => onSelectIndex((activeIndex - 1 + total) % total);
  const stepNext = () => onSelectIndex((activeIndex + 1) % total);

  // Wheel & keyboard navigation when viewing the 3D wheel
  useEffect(() => {
    if (isBookOpen || drawerOpen) return;

    let wheelLock = 0;
    const onWheel = (e: WheelEvent) => {
      // Allow scrolling inside the right HUD description/preview card without hijacking
      const target = e.target as HTMLElement | null;
      if (target && target.closest('.hud-right')) return;

      const now = Date.now();
      if (now - wheelLock < 260) return;
      if (Math.abs(e.deltaY) > 18) {
        wheelLock = now;
        if (e.deltaY > 0) {
          onSelectIndex((activeIndex + 1) % total);
        } else {
          onSelectIndex((activeIndex - 1 + total) % total);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % total);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + total) % total);
      } else if (e.key === 'Enter') {
        onOpenBook(current.id);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, current.id, drawerOpen, isBookOpen, onOpenBook, onSelectIndex, total]);

  if (isBookOpen) return null;

  return (
    <>
      <section className="activities-hud" aria-label="Activities 3D gallery">
        {/* Left HUD: Title, Volume Counter, Wheel Controls */}
        <div className="hud-left hud-interactive view-enter" key={`left-${current.id}`}>
          <span className="hud-counter">
            Volume {current.roman} · Activity {String(current.id).padStart(2, '0')} of {total}
          </span>
          <h1 className="hud-title">{current.title}</h1>
          <div className="hud-author-line">— Rubie A. Quintin · PCK 2</div>

          <div className="wheel-controls">
            <button
              type="button"
              className="icon-circle-btn"
              onClick={stepPrev}
              aria-label="Previous activity"
              title="Previous activity"
            >
              <ChevronUp size={18} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={stepNext}
              aria-label="Next activity"
              title="Next activity"
            >
              <ChevronDown size={18} />
            </button>
            <button
              type="button"
              className="ghost-pill"
              onClick={() => setDrawerOpen(true)}
            >
              <List size={15} />
              All Activities ({total})
            </button>
          </div>
        </div>

        {/* Center Transparent Spacer for 3D Book Wheel */}
        <div className="hud-center-spacer" aria-hidden="true" />

        {/* Right HUD: Description, Metadata Pills, Immediate Live Preview, Open Book CTA */}
        <aside className="hud-right hud-interactive" key={`right-${current.id}`}>
          <p className="hud-description">{current.description}</p>

          <div className="hud-tags">
            <span className="hud-tag">{current.category}</span>
            <span className="hud-tag">{current.formatLabel}</span>
            <span className="hud-tag">{current.focusTag}</span>
          </div>

          <LiveArtifactPreview
            artifacts={current.artifacts}
            compact
            onInspectImages={onInspectImages}
          />

          <div className="hud-footer-actions">
            <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Click 3D cover or open reader
            </span>
            <button
              type="button"
              className="cta-pill"
              onClick={() => onOpenBook(current.id)}
            >
              <BookOpen size={15} />
              Open Book +
            </button>
          </div>
        </aside>
      </section>

      {/* Frosted Glass All Activities Drawer (portaled to body so it covers TopNav & BottomBar cleanly) */}
      {drawerOpen &&
        createPortal(
          <div
            className="drawer-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="All 13 activities index"
            onClick={() => setDrawerOpen(false)}
          >
            <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                    PCK 2 Archive
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.85rem', margin: '2px 0 0', fontWeight: 400 }}>
                    All 13 Activities
                  </h2>
                </div>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close index"
                >
                  <X size={17} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {ACTIVITIES.map((act, idx) => (
                  <button
                    key={act.id}
                    type="button"
                    className={`drawer-item ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => {
                      onSelectIndex(idx);
                      setDrawerOpen(false);
                    }}
                  >
                    <span
                      className="drawer-swatch"
                      style={{ backgroundColor: act.clothColor }}
                    >
                      {act.coverImage ? (
                        <img src={act.coverImage} alt="" />
                      ) : (
                        act.roman
                      )}
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--accent)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Activity {act.id} · {act.formatLabel}
                      </span>
                      <span style={{ display: 'block', fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {act.title.replace(/^Activity \d+:?\s*/i, '')}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
