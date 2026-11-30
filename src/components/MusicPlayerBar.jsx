import React, { useRef } from 'react';
import { BUILTIN_TRACKS, weddingAudio } from '../utils/audio.js';

export default function MusicPlayerBar({
  lang,
  open,
  audioState,
  onClose,
  onTogglePlay,
  onNotify
}) {
  const fileInputRef = useRef(null);
  if (!open) return null;

  const isHi = lang === 'hi';
  const currentTitle =
    audioState.mode === 'mp3' && audioState.customTrackName
      ? audioState.customTrackName
      : isHi
        ? audioState.currentTrack.nameHi
        : audioState.currentTrack.nameEn;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    weddingAudio.loadUserFile(file);
    onNotify(isHi ? `अब बज रहा है: ${file.name}` : `Now playing: ${file.name}`);
  };

  return (
    <div className="music-drawer" role="region" aria-label="Bollywood Wedding Music Player">
      <div className="music-drawer-head">
        <div className="music-now">
          <span className="music-badge">🎵 {isHi ? 'बॉलीवुड विवाह संगीत' : 'Bollywood Wedding Music'}</span>
          <strong className="music-title">{currentTitle}</strong>
        </div>
        <button type="button" className="music-close" onClick={onClose} aria-label="Close music panel">
          ✕
        </button>
      </div>

      <div className="music-track-pills">
        {BUILTIN_TRACKS.map((track, idx) => {
          const active = audioState.mode === 'synth' && audioState.trackIndex === idx;
          return (
            <button
              key={track.id}
              type="button"
              className={`track-pill ${active ? 'active' : ''}`}
              onClick={() => weddingAudio.selectBuiltinTrack(idx)}
            >
              {isHi ? track.nameHi : track.nameEn}
            </button>
          );
        })}
      </div>

      <div className="music-drawer-actions">
        <button type="button" className="btn-royal-gold small" onClick={onTogglePlay}>
          {audioState.isPlaying
            ? isHi
              ? '⏸ संगीत रोकें'
              : '⏸ Pause Music'
            : isHi
              ? '▶ संगीत चलाएँ'
              : '▶ Play Music'}
        </button>

        <button
          type="button"
          className="btn-royal-outline small"
          onClick={() => fileInputRef.current?.click()}
        >
          {isHi ? '+ अपना MP3 गाना चुनें' : '+ Choose Your MP3'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          className="sr-only-input"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
