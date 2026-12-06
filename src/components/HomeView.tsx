import React from 'react';
import { ArrowRight, BookOpen, GraduationCap, MapPin, Sparkles, Sun } from 'lucide-react';
import { HOME_CONTENT, NavTabId } from '../data/portfolioData';

interface HomeViewProps {
  homeAura: boolean;
  onToggleAura: () => void;
  onNavigate: (tab: NavTabId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  homeAura,
  onToggleAura,
  onNavigate,
}) => {
  const isStudio = !homeAura;

  return (
    <>
      {/* Studio light backdrop that fades away cleanly when SHOW AURA reveals the 3D twilight sky */}
      <div
        className={`home-studio-backdrop ${homeAura ? 'is-aura-on' : ''}`}
        aria-hidden="true"
      />

      <section
        className={`home-editorial view-enter ${isStudio ? 'is-studio' : 'is-aura'}`}
        aria-label="Home introduction"
      >
        {/* Left Column: Bold Stacked Display Name + 3 Crisp Micro-Facts */}
        <div className="home-editorial__left">
          <h1 className="home-editorial__name">
            <span>RUBIE</span>
            <span>QUINTIN</span>
          </h1>

          <ul className="home-editorial__facts">
            <li>
              <MapPin size={13} aria-hidden="true" />
              <span>UNIVERSITY OF CAMARINES NORTE</span>
            </li>
            <li>
              <GraduationCap size={13} aria-hidden="true" />
              <span>BTLED – HOME ECONOMICS, 3RD YEAR</span>
            </li>
            <li>
              <Sparkles size={13} aria-hidden="true" />
              <span>COOKING, CRAFTING &amp; EDUCATIONAL TECH</span>
            </li>
          </ul>
        </div>

        {/* Center Column: Seamless Studio Portrait Cutout Rising From Bottom */}
        <div className="home-editorial__center">
          <div className="home-editorial__aura-glow" aria-hidden="true" />
          <img
            src="/media/profile-cutout.png"
            alt="Rubie A. Quintin"
            className="home-editorial__portrait"
          />
        </div>

        {/* Right Column: Short Introduction + Portfolio CTAs */}
        <div className="home-editorial__right">
          <div className="home-editorial__eyebrow">PCK 2 · TTL 1 E-PORTFOLIO</div>
          <div className="home-editorial__subhead">SHORT INTRODUCTION</div>
          <p className="home-editorial__bio">{HOME_CONTENT.intro}</p>

          <div className="home-editorial__actions">
            <button
              type="button"
              className="home-cta-primary"
              onClick={() => onNavigate('activities')}
            >
              <BookOpen size={15} />
              Explore 13 Activities
            </button>
            <button
              type="button"
              className="home-cta-secondary"
              onClick={() => onNavigate('course')}
            >
              About the Course
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Bottom-Left SHOW AURA Toggle (matches reference screenshot) */}
        <button
          type="button"
          className="home-aura-toggle"
          onClick={onToggleAura}
          aria-pressed={homeAura}
        >
          <span className="home-aura-toggle__icon" aria-hidden="true">
            {homeAura ? <Sun size={15} /> : <Sparkles size={15} />}
          </span>
          <span className="home-aura-toggle__text">
            <strong>{homeAura ? 'STUDIO MODE' : 'SHOW AURA'}</strong>
            <small>{homeAura ? 'Return to light studio' : 'Reveal twilight sky'}</small>
          </span>
        </button>
      </section>
    </>
  );
};
