import React from 'react';
import { downloadCalendarEvent } from '../utils/calendar.js';
import { LotusDivider } from './OrnamentDivider.jsx';

export default function EventsSection({ t, lang, onNotify }) {
  const handleAddCalendar = (eventId) => {
    downloadCalendarEvent(eventId);
    onNotify(lang === 'hi' ? 'कैलेंडर रिमाइंडर डाउनलोड हुआ' : 'Calendar invite downloaded');
  };

  return (
    <section id="events" className="section parchment-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider />
        </div>

        <div className="events-grid">
          {t.items.map((item) => (
            <article
              key={item.id}
              className={`event-card reveal ${item.featured ? 'featured-event' : ''}`}
            >
              <div className="event-art">
                <img src={item.image} alt={item.alt} />
                <span className={`event-day-pill ${item.featured ? 'gold-pill' : ''}`}>
                  {item.pill}
                </span>
              </div>
              <div className="event-body">
                <h3 className="event-title">{item.title}</h3>
                <div className="event-meta">
                  <div className="meta-row">
                    <span className="meta-icon">📅</span>
                    <span>{item.date}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-icon">📍</span>
                    <span>{item.venue}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-icon">{item.featured ? '✨' : '🌼'}</span>
                    <span>{item.attire}</span>
                  </div>
                </div>
                <p className="event-desc">{item.desc}</p>
                <button
                  className="btn-calendar"
                  type="button"
                  onClick={() => handleAddCalendar(item.id)}
                >
                  {t.calendarBtn}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div id="bal-aagrah" className="bal-aagrah-card reveal">
          <div className="bal-icon" aria-hidden="true">
            🥁
          </div>
          <div className="bal-content">
            <span className="bal-kicker">{t.balAagrah.kicker}</span>
            <p className="bal-quote">{t.balAagrah.quote}</p>
            <p className="bal-sign">{t.balAagrah.sign}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
