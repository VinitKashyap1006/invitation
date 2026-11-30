import React, { useState } from 'react';
import { DEFAULT_WISHES } from '../data/weddingData.js';
import { sendRsvpOnWhatsApp } from '../utils/calendar.js';
import { LotusDivider } from './OrnamentDivider.jsx';

const STORAGE_KEY = 'menka_sandeep_wishes_v1';
const EVENT_1 = 'पूजा मटकोर एवं हल्दी मेंहदी (10 Dec)';
const EVENT_2 = 'शुभ विवाह (11 Dec)';

function loadInitialWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch {
    // Fallback to defaults
  }
  return DEFAULT_WISHES;
}

export default function RsvpSection({ t, lang, onNotify }) {
  const [wishes, setWishes] = useState(loadInitialWishes);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [guests, setGuests] = useState('2');
  const [events, setEvents] = useState([EVENT_1, EVENT_2]);
  const [wish, setWish] = useState('');
  const [feedback, setFeedback] = useState('');

  const toggleEvent = (val) => {
    setEvents((prev) => (prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWish = wish.trim();
    if (!trimmedName || !trimmedWish) return;

    const entry = {
      name: trimmedName,
      city: city.trim(),
      guests,
      events,
      wish: trimmedWish
    };

    const updated = [entry, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setName('');
    setCity('');
    setGuests('2');
    setEvents([EVENT_1, EVENT_2]);
    setWish('');

    const msg =
      lang === 'hi'
        ? `धन्यवाद ${trimmedName} जी! आपका शुभाशीष व RSVP दर्ज हो गया है। 🙏`
        : `Thank you ${trimmedName}! Your RSVP and blessing have been added.`;
    setFeedback(msg);
    onNotify(msg);
  };

  const handleWhatsApp = () => {
    if (!name.trim()) {
      onNotify(lang === 'hi' ? 'कृपया पहले अपना नाम लिखें' : 'Please enter your name first');
      return;
    }
    sendRsvpOnWhatsApp({
      name: name.trim(),
      city: city.trim(),
      guests,
      events,
      wish: wish.trim()
    });
  };

  return (
    <section id="rsvp" className="section parchment-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider />
        </div>

        <div className="rsvp-layout">
          <form className="rsvp-card reveal" onSubmit={handleSubmit}>
            <h3 className="rsvp-heading">{t.formHeading}</h3>

            <div className="form-group">
              <label htmlFor="guest-name">{t.nameLabel}</label>
              <input
                id="guest-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="guest-city">{t.cityLabel}</label>
                <input
                  id="guest-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t.cityPlaceholder}
                />
              </div>

              <div className="form-group">
                <label htmlFor="guest-count">{t.guestsLabel}</label>
                <select id="guest-count" value={guests} onChange={(e) => setGuests(e.target.value)}>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5+">5+</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <span className="field-label">{t.eventsLabel}</span>
              <div className="checkbox-pills">
                <label className="pill-check">
                  <input
                    type="checkbox"
                    checked={events.includes(EVENT_1)}
                    onChange={() => toggleEvent(EVENT_1)}
                  />
                  <span>{t.event1Label}</span>
                </label>
                <label className="pill-check">
                  <input
                    type="checkbox"
                    checked={events.includes(EVENT_2)}
                    onChange={() => toggleEvent(EVENT_2)}
                  />
                  <span>{t.event2Label}</span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="guest-wish">{t.wishLabel}</label>
              <textarea
                id="guest-wish"
                rows={3}
                required
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                placeholder={t.wishPlaceholder}
              />
            </div>

            <div className="rsvp-btn-row">
              <button type="submit" className="btn-royal-crimson">
                {t.submitBtn}
              </button>
              <button type="button" className="btn-whatsapp" onClick={handleWhatsApp}>
                {t.whatsappBtn}
              </button>
            </div>
            {feedback && (
              <p className="rsvp-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </form>

          <div className="blessings-wall-card reveal">
            <div className="wall-header">
              <h3 className="rsvp-heading">{t.wallHeading}</h3>
              <span className="wall-count">{wishes.length}</span>
            </div>
            <div className="wishes-list">
              {wishes.map((w, index) => (
                <article className="wish-item" key={`${w.name}-${index}`}>
                  <div className="wish-top">
                    <span className="wish-author">{w.name}</span>
                    {w.city && <span className="wish-city">{w.city}</span>}
                  </div>
                  <p className="wish-text">{w.wish}</p>
                  {w.events?.length > 0 && (
                    <div className="wish-events">🪔 {w.events.join(' • ')}</div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
