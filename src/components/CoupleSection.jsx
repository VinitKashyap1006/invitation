import React from 'react';
import { LotusDivider, MandalaCorner } from './OrnamentDivider.jsx';

export default function CoupleSection({ t }) {
  return (
    <section id="couple" className="section crimson-velvet-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider light />
        </div>

        <div className="couple-showcase">
          <article className="person-card reveal">
            <MandalaCorner position="tl" />
            <MandalaCorner position="tr" />
            <div className="person-badge">{t.brideBadge}</div>
            <div className="person-monogram">मे</div>
            <h3 className="person-name">{t.brideName}</h3>
            <p className="person-lineage">
              <strong>{t.brideParentLabel}</strong> <span>{t.brideParents}</span>
            </p>
            <div className="person-addresses">
              <div className="addr-item">
                <span className="addr-tag">{t.brideNativeTag}</span>
                <p>{t.brideNative}</p>
              </div>
              <div className="addr-item">
                <span className="addr-tag">{t.brideCurrentTag}</span>
                <p>{t.brideCurrent}</p>
              </div>
            </div>
          </article>

          <div className="union-emblem reveal" aria-hidden="true">
            <div className="emblem-halo">
              <span className="emblem-word">{t.sangWord}</span>
              <span className="emblem-sub">{t.sangSub}</span>
            </div>
          </div>

          <article className="person-card reveal">
            <MandalaCorner position="tl" />
            <MandalaCorner position="tr" />
            <div className="person-badge">{t.groomBadge}</div>
            <div className="person-monogram">सं</div>
            <h3 className="person-name">{t.groomName}</h3>
            <p className="person-lineage">
              <strong>{t.groomParentLabel}</strong> <span>{t.groomParents}</span>
            </p>
            <div className="person-addresses">
              <div className="addr-item">
                <span className="addr-tag">{t.groomNativeTag}</span>
                <p>{t.groomNative}</p>
              </div>
              <div className="addr-item">
                <span className="addr-tag">{t.groomCurrentTag}</span>
                <p>{t.groomCurrent}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
