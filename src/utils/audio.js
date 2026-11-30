// Rich Multi-Instrument Bollywood Wedding Audio Engine + Custom MP3 Support
// Plays lush synthesized Bollywood-style Bridal & Sangeet arrangements out of the box,
// and seamlessly plays /audio/wedding-song.mp3 or any user-selected MP3 file.

export const BUILTIN_TRACKS = [
  {
    id: 'bridal',
    nameHi: 'सजना शहनाई — विदाई व मिलन धुन',
    nameEn: 'Sajna Shehnai — Bridal Romantic Ballad',
    tempoMs: 420,
    // D Major warm bridal melody (frequencies in Hz, null = sustain/rest)
    melody: [
      587.33, 659.25, 739.99, 659.25, 587.33, null, 493.88, 587.33,
      659.25, 739.99, 783.99, 739.99, 659.25, null, 587.33, null,
      880.0, 783.99, 739.99, 659.25, 739.99, 659.25, 587.33, 493.88,
      440.0, 493.88, 587.33, 659.25, 587.33, null, null, null
    ],
    // D -> Bm7 -> G -> A progression (bass & arpeggio notes per 8-step bar)
    chords: [
      [146.83, 293.66, 369.99, 440.0],
      [123.47, 246.94, 293.66, 369.99],
      [196.0, 293.66, 392.0, 493.88],
      [110.0, 220.0, 277.18, 329.63]
    ],
    dholakPattern: [1, 0, 2, 0, 1, 2, 2, 0]
  },
  {
    id: 'sangeet',
    nameHi: 'मंगल बारात — संगीत व ढोलक धुन',
    nameEn: 'Mangal Baraat — Festive Bollywood Sangeet',
    tempoMs: 310,
    // Joyful Bhupali / Desh festive hook
    melody: [
      523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, null,
      659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, null,
      587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25,
      587.33, 659.25, 587.33, 523.25, 523.25, null, null, null
    ],
    // C -> Am -> F -> G
    chords: [
      [130.81, 261.63, 329.63, 392.0],
      [110.0, 220.0, 261.63, 329.63],
      [174.61, 261.63, 349.23, 440.0],
      [196.0, 246.94, 293.66, 392.0]
    ],
    dholakPattern: [1, 2, 1, 2, 1, 1, 2, 2]
  }
];

class BollywoodWeddingAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.step = 0;
    this.timer = null;

    // Optional MP3 HTMLAudioElement (either /audio/wedding-song.mp3 or user-uploaded)
    this.audioEl = null;
    this.customTrackName = '';
    this.mode = 'synth'; // 'synth' | 'mp3'
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      mode: this.mode,
      trackIndex: this.trackIndex,
      customTrackName: this.customTrackName,
      currentTrack: BUILTIN_TRACKS[this.trackIndex]
    };
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;

      // Subtle palace hall echo
      this.delayNode = this.ctx.createDelay();
      this.delayNode.delayTime.value = 0.28;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.24;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1800;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      delayFilter.connect(compressor);

      this.masterGain.connect(compressor);
      this.masterGain.connect(this.delayNode);
      compressor.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  playLeadNote(freq, durationSec) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const vibrato = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    // Warm expressive flute / shehnai blend
    osc1.type = 'sine';
    osc2.type = 'triangle';

    // Gentle Bollywood meend (pitch slide in from slightly below)
    osc1.frequency.setValueAtTime(freq * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.08);
    osc2.frequency.setValueAtTime(freq * 0.96, now);
    osc2.frequency.exponentialRampToValueAtTime(freq, now + 0.08);

    vibrato.frequency.value = 5.4;
    vibGain.gain.value = freq * 0.008;
    vibrato.connect(vibGain);
    vibGain.connect(osc1.frequency);
    vibGain.connect(osc2.frequency);

    filter.type = 'lowpass';
    filter.frequency.value = 2400;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    vibrato.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
    vibrato.stop(now + durationSec + 0.05);
  }

  playSitarPluck(freq, vol = 0.065) {
    if (!this.ctx || !freq) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.65);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.9);
  }

  playPadChord(chordFreqs, durationSec) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    chordFreqs.slice(0, 3).forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 950;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + durationSec + 0.1);
    });
  }

  playDholakHit(type) {
    if (!this.ctx || !type) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (type === 1) {
      // Warm bass dhama (left-hand dholak thump)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    } else {
      // Crisp chanti / tabla na tap
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.06);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.11);
    }
  }

  tickSynth() {
    if (!this.isPlaying || this.mode !== 'synth') return;
    const track = BUILTIN_TRACKS[this.trackIndex];
    const barIndex = Math.floor((this.step % track.melody.length) / 8);
    const stepInBar = this.step % 8;
    const chord = track.chords[barIndex];

    // Pad chord on start of each 8-step bar
    if (stepInBar === 0) {
      this.playPadChord(chord, (track.tempoMs * 8) / 1000);
    }

    // Sitar / acoustic arpeggio
    if (stepInBar % 2 === 0) {
      const arpNote = chord[(stepInBar / 2) % chord.length];
      this.playSitarPluck(arpNote * 2, 0.045);
    }

    // Soft dholak pulse
    this.playDholakHit(track.dholakPattern[stepInBar]);

    // Expressive Bollywood melody note
    const note = track.melody[this.step % track.melody.length];
    if (note) {
      this.playLeadNote(note, (track.tempoMs * 1.9) / 1000);
    }

    this.step += 1;
  }

  async tryDefaultMp3() {
    // Auto-detect if user added public/audio/wedding-song.mp3
    try {
      const res = await fetch('/audio/wedding-song.mp3', { method: 'HEAD' });
      if (res.ok && res.headers.get('content-type')?.includes('audio')) {
        this.loadMp3Url('/audio/wedding-song.mp3', 'Custom Wedding Song');
        return true;
      }
    } catch {
      // Ignore if absent
    }
    return false;
  }

  loadMp3Url(url, label) {
    this.stop();
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.audioEl = new Audio(url);
    this.audioEl.loop = true;
    this.audioEl.volume = 0.85;
    this.mode = 'mp3';
    this.customTrackName = label;
    this.emit();
  }

  loadUserFile(file) {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, '');
    this.loadMp3Url(objectUrl, cleanName);
    this.start();
  }

  selectBuiltinTrack(index) {
    this.mode = 'synth';
    this.trackIndex = index % BUILTIN_TRACKS.length;
    this.step = 0;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.isPlaying) {
      clearInterval(this.timer);
      const track = BUILTIN_TRACKS[this.trackIndex];
      this.tickSynth();
      this.timer = setInterval(() => this.tickSynth(), track.tempoMs);
    }
    this.emit();
  }

  start() {
    if (this.mode === 'mp3' && this.audioEl) {
      this.audioEl.play().catch(() => {});
      this.isPlaying = true;
      this.emit();
      return true;
    }

    if (!this.ensureContext()) return false;
    if (this.isPlaying) return true;

    this.mode = 'synth';
    this.isPlaying = true;
    const track = BUILTIN_TRACKS[this.trackIndex];
    this.tickSynth();
    this.timer = setInterval(() => this.tickSynth(), track.tempoMs);
    this.emit();
    return true;
  }

  stop() {
    this.isPlaying = false;
    clearInterval(this.timer);
    this.timer = null;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.emit();
  }
}

export const weddingAudio = new BollywoodWeddingAudio();
