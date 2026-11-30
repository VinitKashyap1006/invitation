import React from 'react';
import { LotusDivider, MandalaCorner } from './OrnamentDivider.jsx';

export default function NimantranSection({ t, lang }) {
  return (
    <section id="nimantran" className="section parchment-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">{t.kicker}</span>
          <h2 className="section-title">{t.title}</h2>
          <LotusDivider />
        </div>

        <div className="shloka-folio reveal">
          <MandalaCorner position="tl" />
          <MandalaCorner position="tr" />
          <MandalaCorner position="bl" />
          <MandalaCorner position="br" />

          <div className="ganesh-verse">
            <p className="verse-title">{t.ganeshTitle}</p>
            <p className="verse-lines">
              विघ्न हरण मंगल करण, श्री गणपति महाराज ।
              <br />
              प्रथम निमंत्रण आपको, पूरण करियो काज ।।
            </p>
            {lang === 'en' && (
              <p className="verse-translation">
                “Remover of obstacles and harbinger of auspiciousness, O Lord Ganpati — our very first
                invitation is to You; bless and fulfill this sacred union.”
              </p>
            )}
          </div>

          <div className="welcome-verse">
            <p className="verse-salutation">{t.salutation}</p>
            <p className="verse-lines featured-verse">
              सौभाग्य हमारा तब होगा, जब दर्शन हम आपका पायेंगे ।
              <br />
              हृदय कमल खिल जायेगा, जब आप द्वार हमारे आवेंगे ।।
            </p>
            <p className="verse-translation">{t.translation}</p>
          </div>

          <div className="poetic-couplets-grid">
            <blockquote className="couplet-card">
              <span className="couplet-mark">❝</span>
              <p>
                बांध लो मन को इस बंधन में रस्म नहीं दस्तूर है ये ।
                <br />
                कौन मिटा सकता है इसको रंग नहीं सिंदूर है ये ।।
              </p>
              <span className="couplet-caption">{t.couplet1Caption}</span>
            </blockquote>

            <blockquote className="couplet-card">
              <span className="couplet-mark">❝</span>
              <p>
                सजा रहेगा बाग तुम्हारा, प्रेम पुष्प की डाली से ।
                <br />
                सदा सुहागन बनी रहोगी, अमर सुहाग की लाली से ।।
              </p>
              <span className="couplet-caption">{t.couplet2Caption}</span>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
