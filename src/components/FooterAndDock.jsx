import React from 'react';
import { shareInviteOnWhatsApp } from '../utils/calendar.js';

export default function FooterAndDock({ tFooter, tDock, lang, isPlaying, onOpenMusic, onNotify }) {
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onNotify(lang === 'hi' ? 'निमंत्रण लिंक कॉपी हो गया!' : 'Invite link copied!');
    } catch {
      onNotify(window.location.href);
    }
  };

  return (
    <>
      <footer className="royal-footer">
        <div className="container footer-inner">
          <p className="footer-hashtag">#MenkaSangSandeep • #मेनका_संग_संदीप</p>
          <p className="footer-names">{tFooter.names}</p>
          <p className="footer-sub">{tFooter.sub}</p>
          <div className="footer-share-row">
            <button
              className="btn-royal-gold small"
              type="button"
              onClick={shareInviteOnWhatsApp}
            >
              {tFooter.shareBtn}
            </button>
            <button className="btn-royal-outline small" type="button" onClick={handleCopyLink}>
              {tFooter.copyBtn}
            </button>
          </div>
        </div>
      </footer>

      <nav className="mobile-dock" aria-label="Quick Actions">
        <a href="#events">
          <span>🪔</span>
          <span>{tDock.events}</span>
        </a>
        <a href="#venue">
          <span>📍</span>
          <span>{tDock.venue}</span>
        </a>
        <button type="button" onClick={onOpenMusic} className={isPlaying ? 'dock-active' : ''}>
          <span>{isPlaying ? '🎶' : '🎵'}</span>
          <span>{tDock.music}</span>
        </button>
        <a href="#rsvp">
          <span>💌</span>
          <span>{tDock.rsvp}</span>
        </a>
        <button type="button" onClick={shareInviteOnWhatsApp}>
          <span>📲</span>
          <span>{tDock.share}</span>
        </button>
      </nav>
    </>
  );
}
