import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NavTabId, REFLECTION_CONTENT } from '../data/portfolioData';

interface ReflectionViewProps {
  onNavigate: (tab: NavTabId) => void;
}

export const ReflectionView: React.FC<ReflectionViewProps> = ({ onNavigate }) => {
  return (
    <article className="reflection-card glass-panel view-enter" aria-label="Course reflection">
      <span className="eyebrow-pill">{REFLECTION_CONTENT.eyebrow}</span>
      <h1 className="reflection-title">{REFLECTION_CONTENT.title}</h1>

      <blockquote className="reflection-quote">{REFLECTION_CONTENT.pullQuote}</blockquote>

      <div className="reflection-prose">
        {REFLECTION_CONTENT.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div style={{ marginTop: '28px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="cta-pill"
          onClick={() => onNavigate('author')}
        >
          About the Author
          <ArrowRight size={15} />
        </button>
        <button
          type="button"
          className="ghost-pill"
          onClick={() => onNavigate('activities')}
        >
          Return to Activities
        </button>
      </div>
    </article>
  );
};
