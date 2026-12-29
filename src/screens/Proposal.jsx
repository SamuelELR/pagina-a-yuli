import { useRef, useState } from "react";
import { CONFIG, NO_MESSAGES } from "../config";
import { FloatingHearts, GoldDust, Petals, RosesDecor, Stars } from "../components/Effects";
import { BeatingHeart, MusicControl, PrimaryButton } from "../components/UI";

export function Proposal({ onYes }) {
  const noRef = useRef(null);
  const [msgIndex, setMsgIndex] = useState(0);
  const [escaped, setEscaped] = useState(false);

  const dodge = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const btn = noRef.current;
    if (!btn) return;
    const pad = 12;
    const w = btn.offsetWidth;
    const h = btn.offsetHeight;
    const maxX = Math.max(pad, window.innerWidth - w - pad);
    const maxY = Math.max(pad, window.innerHeight - h - pad);
    let x = pad + Math.random() * (maxX - pad);
    let y = pad + Math.random() * (maxY - pad);
    const yes = document.querySelector(".yes-btn");
    if (yes) {
      const r = yes.getBoundingClientRect();
      const overlap =
        x < r.right && x + w > r.left && y < r.bottom && y + h > r.top;
      if (overlap) {
        x = x > window.innerWidth / 2 ? pad : maxX;
        y = y > window.innerHeight / 2 ? pad : maxY;
      }
    }
    btn.style.position = "fixed";
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.right = "auto";
    btn.style.bottom = "auto";
    setEscaped(true);
    setMsgIndex((i) => (i + 1) % NO_MESSAGES.length);
  };

  return (
    <section className="screen proposal-screen">
      <Stars extra={20} />
      <GoldDust count={28} />
      <Petals count={22} />
      <FloatingHearts count={22} />
      <RosesDecor />
      <MusicControl />
      <div className="proposal-inner">
        <BeatingHeart giant />
        <p className="proposal-lead">
          {CONFIG.herName}, después de este pequeño regalo, tengo algo que preguntarte...
        </p>
        <h1 className="proposal-title">¿QUIERES SER MI NOVIA? ❤️</h1>
        <div className={`choice-row ${escaped ? "escaped" : ""}`}>
          <PrimaryButton className="yes-btn" onClick={onYes}>
            ¡SÍ, QUIERO! ❤️
          </PrimaryButton>
          <button
            ref={noRef}
            type="button"
            className="btn-no"
            onPointerDown={dodge}
            onPointerEnter={dodge}
            onClick={dodge}
          >
            {escaped ? NO_MESSAGES[msgIndex] : "No 🙈"}
          </button>
        </div>
      </div>
    </section>
  );
}
