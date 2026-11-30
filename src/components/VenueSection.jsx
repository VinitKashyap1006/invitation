import React from 'react';
import { GOOGLE_MAPS_EMBED, GOOGLE_MAPS_URL, VENUE_COPY_TEXT } from '../data/weddingData.js';
import { LotusDivider } from './OrnamentDivider.jsx';

export default function VenueSection({ t, lang, onNotify }) {
  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_COPY_TEXT);
      onNotify(lang === 'hi' ? 'विवाह स्थल का पता कॉपी हो गया!' : 'Venue address copied!');
    } catch {
      onNotify(VENUE_COPY_TEXT);
    }
  };

  return (
    <section id="venue" className="section royal-sandstone-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider />
        </div>

        <div className="venue-card reveal">
          <div className="venue-details">
            <span className="venue-badge">{t.badge}</span>
            <h3 className="venue-name">{t.name}</h3>
            <p className="venue-address">{t.address}</p>
            <p className="venue-note">{t.note}</p>

            <div className="venue-actions">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-crimson"
              >
                {t.mapsBtn}
              </a>
              <button className="btn-soft-outline" type="button" onClick={handleCopyAddress}>
                {t.copyBtn}
              </button>
            </div>
          </div>

          <div className="venue-map-visual">
            <div className="map-frame">
              <iframe
                title="Kalawati Marriage Hall, Chitbaragaon, Ballia"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={GOOGLE_MAPS_EMBED}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
