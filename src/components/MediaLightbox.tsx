import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  caption: string;
}

interface MediaLightboxProps {
  images: LightboxImage[];
  index: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  images,
  index,
  onChangeIndex,
  onClose,
}) => {
  const current = images[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onChangeIndex((index + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onChangeIndex((index - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, index, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Full resolution photo preview"
      onClick={onClose}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
          maxWidth: '94vw',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <img className="lightbox-img" src={current.src} alt={current.caption} />
        <div
          style={{
            color: '#F7EFE2',
            fontSize: '0.9rem',
            textAlign: 'center',
            maxWidth: '640px',
          }}
        >
          {current.caption}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="ghost-pill"
                onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
              >
                <ChevronLeft size={16} /> Prev
              </button>
              <span style={{ color: 'rgba(247,239,226,0.72)', fontSize: '0.8rem' }}>
                {index + 1} / {images.length}
              </span>
              <button
                type="button"
                className="ghost-pill"
                onClick={() => onChangeIndex((index + 1) % images.length)}
              >
                Next <ChevronRight size={16} />
              </button>
            </>
          )}
          <button type="button" className="cta-pill" onClick={onClose}>
            <X size={15} /> Close
          </button>
        </div>
      </div>
    </div>
  );
};
