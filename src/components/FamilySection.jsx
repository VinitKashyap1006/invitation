import React from 'react';
import { LotusDivider } from './OrnamentDivider.jsx';

export default function FamilySection({ t }) {
  return (
    <section id="family" className="section crimson-velvet-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider light />
        </div>

        <div className="family-grid">
          <article className="family-card reveal">
            <span className="family-role">{t.presakRole}</span>
            <h3 className="family-head">{t.presakName}</h3>
            <p className="family-info">{t.presakAddress}</p>
            <div className="phone-list">
              <a href="tel:+918887528994" className="phone-chip">
                <span>📞</span> +91 88875 28994
              </a>
              <a href="tel:+918115526215" className="phone-chip">
                <span>📞</span> +91 81155 26215
              </a>
            </div>
          </article>

          <article className="family-card reveal">
            <span className="family-role">{t.darshanRole}</span>
            <h3 className="family-head">{t.darshanHead}</h3>
            <p className="family-names-list">{t.darshanNames}</p>
          </article>

          <article className="family-card reveal">
            <span className="family-role">{t.akankshiRole}</span>
            <h3 className="family-head">{t.akankshiName}</h3>
            <p className="family-info">{t.akankshiNote}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
