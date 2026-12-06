import React from 'react';
import { NavTabId } from '../data/portfolioData';
import { SKY_THEMES, THEME_ORDER, ThemeKey } from '../data/themes';

interface BottomBarProps {
  activeTab: NavTabId;
  isHomeStudio: boolean;
  theme: ThemeKey;
  soundOn: boolean;
  onChangeTheme: (next: ThemeKey) => void;
  onToggleSound: () => void;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  activeTab,
  isHomeStudio,
  theme,
  soundOn,
  onChangeTheme,
  onToggleSound,
}) => {
  const hint =
    activeTab === 'home'
      ? ''
      : activeTab === 'activities'
        ? 'Scroll or use arrows to turn the wheel · Click the book or Open Book to read'
        : activeTab === 'author'
          ? 'Drag or click any frame in the 3D gallery to inspect · University of Camarines Norte'
          : 'PCK 2: Technology for Teaching and Learning 1 · University of Camarines Norte';

  return (
    <footer className={`bottom-bar ${isHomeStudio ? 'is-studio' : ''}`}>
      <div className="bottom-hint">{hint}</div>

      <div className="bottom-controls">
        <div className="theme-switcher" role="group" aria-label="Sky atmosphere">
          {THEME_ORDER.map((key) => {
            const cfg = SKY_THEMES[key];
            return (
              <button
                key={key}
                type="button"
                className={`theme-dot ${theme === key ? 'active' : ''}`}
                style={{ backgroundColor: cfg.swatch }}
                title={`${cfg.label} sky`}
                aria-label={`Switch to ${cfg.label} sky`}
                aria-pressed={theme === key}
                onClick={() => onChangeTheme(key)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className={`sound-btn ${soundOn ? 'on' : ''}`}
          onClick={onToggleSound}
          aria-pressed={soundOn}
          aria-label="Toggle ambient evening sound"
        >
          <span className="sound-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Sound: {soundOn ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </footer>
  );
};
