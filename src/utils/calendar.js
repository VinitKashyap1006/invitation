import { HOST_WHATSAPP, VENUE_ICS_LOCATION } from '../data/weddingData.js';

const EVENTS_ICS = {
  haldi: {
    title: 'पूजा मटकोर एवं हल्दी मेंहदी — मेनका संग संदीप',
    start: '20261210T100000',
    end: '20261210T180000',
    desc: 'Menka & Sandeep Wedding: Puja Matkor, Haldi & Mehndi Ceremony. Host: Manish Kumar (+91 88875 28994).'
  },
  vivah: {
    title: 'शुभ-विवाह — मेनका संग संदीप (Menka & Sandeep Wedding)',
    start: '20261211T190000',
    end: '20261212T040000',
    desc: 'Aayu. Kumari Menka weds Chi. Sandeep Kumar Sharma. Host: Manish Kumar (+91 88875 28994).'
  }
};

export function downloadCalendarEvent(eventKey) {
  const evt = EVENTS_ICS[eventKey];
  if (!evt) return;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MenkaSangSandeep//WeddingInvite//EN',
    'BEGIN:VEVENT',
    `UID:${eventKey}-2026@menkasangsandeep`,
    `DTSTART;TZID=Asia/Kolkata:${evt.start}`,
    `DTEND;TZID=Asia/Kolkata:${evt.end}`,
    `SUMMARY:${evt.title}`,
    `LOCATION:${VENUE_ICS_LOCATION}`,
    `DESCRIPTION:${evt.desc}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `menka-sandeep-${eventKey}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function shareInviteOnWhatsApp() {
  const shareMsg =
    `✨ *श्री निमंत्रण — शुभ-विवाह* ✨\n` +
    `*मेनका संग संदीप*\n\n` +
    `📅 *पूजा मटकोर व हल्दी मेंहदी:* 10 दिसम्बर 2026 (गुरुवार)\n` +
    `💍 *शुभ-विवाह:* 11 दिसम्बर 2026 (शुक्रवार)\n` +
    `📍 *स्थान:* कलावती मैरेज हॉल, चितबड़ागाँव, बलिया (उ.प्र.)\n\n` +
    `आप सपरिवार पधारकर नव-दम्पति को शुभाशिष प्रदान करें। 🙏\n` +
    `${window.location.href}`;

  window.open(`https://wa.me/?text=${encodeURIComponent(shareMsg)}`, '_blank', 'noopener,noreferrer');
}

export function sendRsvpOnWhatsApp(data) {
  const text =
    `🙏 *RSVP — मेनका संग संदीप शुभ-विवाह*\n` +
    `नाम: ${data.name}\n` +
    (data.city ? `शहर/गाँव: ${data.city}\n` : '') +
    `सदस्य संख्या: ${data.guests}\n` +
    `कार्यक्रम: ${data.events.join(', ') || 'शुभ विवाह'}\n` +
    (data.wish ? `शुभाशीष: ${data.wish}` : '');

  window.open(
    `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer'
  );
}
