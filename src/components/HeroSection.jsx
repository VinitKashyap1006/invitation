import React, { useEffect, useState } from 'react';
import { TARGET_WEDDING_ISO } from '../data/weddingData.js';

function getTimeLeft() {
  const target = new Date(TARGET_WEDDING_ISO).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60)
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function HeroSection({ t }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const counts = [timeLeft.days, timeLeft.hours, timeLeft.mins, timeLeft.secs];

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <img src="/assets/palace-hero.jpg" alt="Royal Indian Wedding Mandap Backdrop" className="hero-bg-img" />
        <div className="hero-overlay" />
      </div>

      <div className="toran-border" aria-hidden="true">
        <svg viewBox="0 0 1200 72" preserveAspectRatio="none">
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c99738" />
              <stop offset="50%" stopColor="#f7dc88" />
              <stop offset="100%" stopColor="#c99738" />
            </linearGradient>
          </defs>
          <path
            d="M0,4 Q75,54 150,4 Q225,54 300,4 Q375,54 450,4 Q525,54 600,4 Q675,54 750,4 Q825,54 900,4 Q975,54 1050,4 Q1125,54 1200,4"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="2.5"
          />
          <g fill="#f59e0b">
            {[75, 225, 375, 525, 675, 825, 975, 1125].map((cx) => (
              <circle key={`m-${cx}`} cx={cx} cy="30" r="6" />
            ))}
          </g>
          <g fill="#be123c">
            {[75, 225, 375, 525, 675, 825, 975, 1125].map((cx) => (
              <circle key={`r-${cx}`} cx={cx} cy="40" r="4" />
            ))}
          </g>
        </svg>
      </div>

      <div className="hero-content container">
        <div className="hero-jharokha">
          <div className="ganesh-medallion">
            <img src="/assets/ganesha-motif.jpg" alt="श्री गणेश जी" />
          </div>

          <p className="hero-invocation">{t.invocation}</p>
          <p className="hero-tagline">{t.tagline}</p>

          <h1 className="hero-title">
            <span className="bride-hero">{t.bride}</span>
            <span className="sang-badge">
              <span className="sang-line" />
              <span className="sang-word">{t.sang}</span>
              <span className="sang-line" />
            </span>
            <span className="groom-hero">{t.groom}</span>
          </h1>

          <div className="hero-date-ribbon">
            <span className="ribbon-ornament">❖</span>
            <span>{t.dateRibbon}</span>
            <span className="ribbon-ornament">❖</span>
          </div>

          <p className="hero-venue-line">{t.venueLine}</p>

          <div className="countdown-grid" aria-label="Wedding Countdown">
            {counts.map((val, idx) => (
              <div className="count-box" key={t.countdown[idx]}>
                <span className="count-num">{pad(val)}</span>
                <span className="count-label">{t.countdown[idx]}</span>
              </div>
            ))}
          </div>

          <div className="hero-cta-row">
            <a href="#events" className="btn-royal-gold">
              {t.ctaEvents}
            </a>
            <a href="#rsvp" className="btn-royal-outline">
              {t.ctaRsvp}
            </a>
          </div>
        </div>
      </div>

      <a href="#nimantran" className="scroll-cue" aria-label="Scroll down">
        <span>{t.scrollCue}</span>
        <span className="scroll-arrow">↓</span>
      </a>
    </section>
  );
}
