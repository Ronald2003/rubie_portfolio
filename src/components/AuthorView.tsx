import React from 'react';
import { AUTHOR_CONTENT, HOME_CONTENT } from '../data/portfolioData';
import { Author3DCarousel } from './Author3DCarousel';
import { LightboxImage } from './MediaLightbox';

interface AuthorViewProps {
  onInspectImages: (images: LightboxImage[], startIndex: number) => void;
}

export const AuthorView: React.FC<AuthorViewProps> = ({ onInspectImages }) => {
  return (
    <div className="author-layout view-enter">
      <section className="author-card glass-panel" aria-label="About the Author">
        <div className="author-avatar-mat">
          <img
            src={HOME_CONTENT.portraitSrc}
            alt="Formal portrait of Rubie A. Quintin"
          />
        </div>

        <div>
          <span className="eyebrow-pill">{AUTHOR_CONTENT.eyebrow}</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
              lineHeight: 1.04,
              margin: '12px 0 6px',
            }}
          >
            {AUTHOR_CONTENT.name}
          </h1>
          <div style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '14px', fontWeight: 500 }}>
            {AUTHOR_CONTENT.role}
          </div>
          <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.72, color: 'var(--text-secondary)' }}>
            {AUTHOR_CONTENT.bio}
          </p>

          <div className="author-highlights">
            {AUTHOR_CONTENT.highlights.map((item) => (
              <div key={item.label} className="meta-box">
                <span className="meta-box__label">{item.label}</span>
                <span className="meta-box__value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Author3DCarousel onInspectImages={onInspectImages} />
    </div>
  );
};
