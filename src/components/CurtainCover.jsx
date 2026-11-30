import React from 'react';

export default function CurtainCover({ t, stage, onOpen }) {
  const classes = [
    'curtain-overlay',
    stage === 'opening' || stage === 'opened' ? 'opening' : '',
    stage === 'opened' ? 'opened' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id="invite-curtain"
      className={classes}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      <div className="curtain-panel curtain-left" />
      <div className="curtain-panel curtain-right" />
      <div className="curtain-center-card">
        <div className="curtain-arch">
          <div className="curtain-ganesh">
            <img src="/assets/ganesha-motif.jpg" alt="श्री गणेशाय नमः" />
          </div>
          <p className="curtain-mantra">{t.mantra}</p>
          <p className="curtain-nimantran">{t.nimantran}</p>

          <div className="curtain-names">
            <span>{t.bride}</span>
            <span className="curtain-sang">{t.sang}</span>
            <span>{t.groom}</span>
          </div>

          <p className="curtain-date">{t.date}</p>

          <button className="wax-seal-btn" type="button" onClick={onOpen}>
            <span className="seal-text">{t.openBtn}</span>
            <span className="seal-sub">{t.openSub}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
