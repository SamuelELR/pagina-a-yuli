import { useEffect, useState } from "react";
import { isMusicPlaying, setMusicListener, toggleMusic } from "../music";
import { CONFIG } from "../config";

export function ProgressBar({ step, total }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="progress-wrap" aria-label="Progreso de la carta">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-label">
        {step} / {total}
      </span>
    </div>
  );
}

export function MusicControl() {
  const [on, setOn] = useState(isMusicPlaying());

  useEffect(() => {
    setMusicListener(setOn);
    return () => setMusicListener(null);
  }, []);

  return (
    <button
      type="button"
      className="music-btn"
      onClick={() => toggleMusic()}
      aria-pressed={on}
      aria-label={on ? "Pausar música" : "Reproducir música romántica"}
    >
      {on ? "♪ Música" : "♫ Música"}
    </button>
  );
}

export function PrimaryButton({ children, onClick, disabled, className = "", type = "button" }) {
  return (
    <button type={type} className={`btn-primary ${className}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function Cake() {
  return (
    <div className="cake" aria-hidden="true">
      <div className="candles">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="candle" style={{ animationDelay: `${i * 0.12}s` }}>
            <span className="flame" />
            <span className="wick" />
          </div>
        ))}
      </div>
      <div className="cake-top" />
      <div className="cake-layer l1" />
      <div className="cake-layer l2" />
      <div className="cake-plate" />
    </div>
  );
}

export function GiftBox({ open }) {
  return (
    <div className={`gift ${open ? "open" : ""}`} aria-hidden="true">
      <div className="gift-lid">
        <div className="gift-bow" />
      </div>
      <div className="gift-box">
        <div className="gift-ribbon" />
      </div>
    </div>
  );
}

export function Moon() {
  return (
    <div className="moon" aria-hidden="true">
      <span className="moon-glow" />
    </div>
  );
}

export function BeatingHeart({ giant = false }) {
  return (
    <div className={`beat-heart ${giant ? "giant" : ""}`} aria-hidden="true">
      ❤
    </div>
  );
}

export function Lock({ unlocked }) {
  return (
    <div className={`lock ${unlocked ? "unlocked" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 80 92" width="72" height="84">
        <path
          className="shackle"
          d="M22 38 V24 a18 18 0 0 1 36 0 V38"
          fill="none"
          stroke="#e8c36a"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <rect x="12" y="36" width="56" height="44" rx="10" fill="url(#lg)" />
        <circle cx="40" cy="56" r="6" fill="#2a0814" />
        <rect x="37" y="60" width="6" height="10" rx="2" fill="#2a0814" />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4d58d" />
            <stop offset="100%" stopColor="#b8860b" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Envelope({ name, open, onOpen }) {
  return (
    <button type="button" className={`envelope ${open ? "open" : ""}`} onClick={onOpen} aria-label="Abrir carta">
      <span className="env-seal">❤</span>
      <span className="env-flap" />
      <span className="env-body">
        <span className="env-name">Para {name}</span>
      </span>
    </button>
  );
}

export function RestartButton({ onRestart }) {
  return (
    <button type="button" className="restart-btn" onClick={onRestart}>
      Volver a vivir la sorpresa ✨
    </button>
  );
}

export function FooterNote() {
  return <p className="tiny-note">Una carta de {CONFIG.hisName} para {CONFIG.herName}</p>;
}
