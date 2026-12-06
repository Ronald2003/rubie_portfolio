import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, NavTabId } from '../data/portfolioData';

interface TopNavProps {
  activeTab: NavTabId;
  isHomeStudio: boolean;
  onSelectTab: (tab: NavTabId) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ activeTab, isHomeStudio, onSelectTab }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: NavTabId) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`top-nav ${isHomeStudio ? 'is-studio' : ''}`}>
        {isHomeStudio ? (
          <div className="studio-nav-pill">
            <button type="button" className="studio-brand" onClick={() => handleNav('home')}>
              RUBIE QUINTIN
            </button>

            <nav className="studio-nav-links" aria-label="Portfolio sections">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`studio-nav-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn is-studio-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        ) : (
          <>
            <button type="button" className="brand-mark" onClick={() => handleNav('home')}>
              <span className="brand-mark__name">Rubie Quintin</span>
              <span className="brand-mark__tag">PCK 2</span>
            </button>

            <nav className="nav-links" aria-label="Portfolio sections">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </>
        )}
      </header>

      {mobileOpen && (
        <div
          className={`mobile-drawer ${isHomeStudio ? 'is-studio' : ''}`}
          role="dialog"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};
