import React from 'react';

export default function Navbar({ lang, t, isPlaying, onToggleLang, onToggleMusic }) {
  return (
    <header className="top-nav">
      <div className="nav-inner">
        <a href="#hero" className="nav-brand">
          <span className="brand-monogram">मे • सं</span>
          <span className="brand-title">{t.brandTitle}</span>
        </a>

        <nav className="nav-links" aria-label="Main Navigation">
          {t.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="pill-btn lang-btn"
            type="button"
            onClick={onToggleLang}
            title="Switch Language (Hindi / English)"
          >
            <span className={lang === 'hi' ? 'active' : ''}>हिन्दी</span>
            <span className="lang-sep">/</span>
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
          </button>

          <button
            className={`icon-btn ${isPlaying ? 'playing' : ''}`}
            type="button"
            onClick={onToggleMusic}
            aria-label="Toggle Wedding Music"
            title={lang === 'hi' ? 'संगीत चालू / बंद करें' : 'Toggle Wedding Music'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
            )}
            <span className="music-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
