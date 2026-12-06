import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COURSE_CONTENT, NavTabId } from '../data/portfolioData';

interface CourseViewProps {
  onNavigate: (tab: NavTabId) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({ onNavigate }) => {
  return (
    <section className="course-card glass-panel view-enter" aria-label="About the Course">
      <span className="eyebrow-pill">
        <Sparkles size={13} />
        {COURSE_CONTENT.pill}
      </span>

      <h1 className="course-title">{COURSE_CONTENT.title}</h1>

      <div className="course-body">
        <p>{COURSE_CONTENT.paragraph1}</p>
        <p>{COURSE_CONTENT.paragraph2}</p>
      </div>

      <div className="course-meta-grid">
        {COURSE_CONTENT.metadata.map((item) => (
          <div key={item.label} className="meta-box">
            <span className="meta-box__label">{item.label}</span>
            <span className="meta-box__value">{item.value}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <button
          type="button"
          className="cta-pill"
          onClick={() => onNavigate('activities')}
        >
          Browse Course Activities
          <ArrowRight size={15} />
        </button>
        <button
          type="button"
          className="ghost-pill"
          onClick={() => onNavigate('reflection')}
        >
          Read Reflection
        </button>
      </div>
    </section>
  );
};
