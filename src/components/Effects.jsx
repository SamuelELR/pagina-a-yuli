import { useEffect, useMemo, useRef } from "react";
import { useParticleScale, usePrefersReducedMotion } from "../hooks";

function seededItems(count, make) {
  return Array.from({ length: count }, (_, i) => make(i));
}

export function Stars({ extra = 0 }) {
  const scale = useParticleScale();
  const count = Math.round((48 + extra) * scale);
  const stars = useMemo(
    () =>
      seededItems(count, (i) => ({
        id: i,
        left: `${(i * 47) % 100}%`,
        top: `${(i * 31) % 100}%`,
        size: 1 + (i % 3),
        delay: `${(i % 12) * 0.35}s`,
        dur: `${1.8 + (i % 5) * 0.4}s`,
      })),
    [count]
  );

  return (
    <div className="layer stars" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.dur,
          }}
        />
      ))}
    </div>
  );
}

export function FloatingHearts({ count = 16 }) {
  const scale = useParticleScale();
  const n = Math.round(count * scale);
  const hearts = useMemo(
    () =>
      seededItems(n, (i) => ({
        id: i,
        left: `${(i * 17 + 5) % 96}%`,
        delay: `${(i % 10) * 0.7}s`,
        dur: `${9 + (i % 7)}s`,
        size: `${14 + (i % 16)}px`,
        op: 0.25 + (i % 5) * 0.12,
        char: i % 4 === 0 ? "♡" : "❤",
      })),
    [n]
  );

  return (
    <div className="layer hearts" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="float-heart"
          style={{
            left: h.left,
            animationDelay: h.delay,
            animationDuration: h.dur,
            fontSize: h.size,
            opacity: h.op,
          }}
        >
          {h.char}
        </span>
      ))}
    </div>
  );
}

export function Petals({ count = 18 }) {
  const scale = useParticleScale();
  const n = Math.round(count * scale);
  const petals = useMemo(
    () =>
      seededItems(n, (i) => ({
        id: i,
        left: `${(i * 13 + 3) % 100}%`,
        delay: `${(i % 9) * 0.6}s`,
        dur: `${8 + (i % 6)}s`,
        rot: `${i * 40}deg`,
      })),
    [n]
  );

  return (
    <div className="layer petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            "--rot": p.rot,
          }}
        />
      ))}
    </div>
  );
}

export function GoldDust({ count = 22 }) {
  const scale = useParticleScale();
  const n = Math.round(count * scale);
  const dots = useMemo(
    () =>
      seededItems(n, (i) => ({
        id: i,
        left: `${(i * 19) % 100}%`,
        top: `${(i * 23) % 100}%`,
        delay: `${(i % 8) * 0.4}s`,
        size: 2 + (i % 3),
      })),
    [n]
  );

  return (
    <div className="layer dust" aria-hidden="true">
      {dots.map((d) => (
        <span
          key={d.id}
          className="spark"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
          }}
        />
      ))}
    </div>
  );
}

export function Balloons({ count = 7 }) {
  const scale = useParticleScale();
  const n = Math.max(0, Math.round(count * (scale === 0 ? 0 : Math.max(scale, 0.5))));
  const items = useMemo(
    () =>
      seededItems(n, (i) => ({
        id: i,
        left: `${8 + ((i * 14) % 82)}%`,
        delay: `${i * 0.4}s`,
        color: ["#ff6b9d", "#e8c36a", "#ff4d6d", "#f8c8dc", "#c45c7a"][i % 5],
        dur: `${11 + (i % 5)}s`,
      })),
    [n]
  );

  return (
    <div className="layer balloons" aria-hidden="true">
      {items.map((b) => (
        <span
          key={b.id}
          className="balloon"
          style={{
            left: b.left,
            animationDelay: b.delay,
            animationDuration: b.dur,
            "--b": b.color,
          }}
        />
      ))}
    </div>
  );
}

export function RosesDecor() {
  return (
    <div className="layer roses-edge" aria-hidden="true">
      <span className="rose r1">🌹</span>
      <span className="rose r2">🌹</span>
      <span className="rose r3">🥀</span>
      <span className="rose r4">🌹</span>
      <span className="rose r5">🌷</span>
      <span className="rose r6">🌹</span>
    </div>
  );
}

export function ConfettiCanvas({ active }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!active || reduced) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#ff4d7a", "#e8c36a", "#fff8f0", "#ff8fab", "#c1121f", "#ffd6e8"];
    const n = window.innerWidth < 768 ? 70 : 140;
    const bits = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      c: colors[Math.floor(Math.random() * colors.length)],
      vy: 1.4 + Math.random() * 2.6,
      vx: -1 + Math.random() * 2,
      r: Math.random() * Math.PI,
      vr: -0.12 + Math.random() * 0.24,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, reduced]);

  if (!active || reduced) return null;
  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />;
}

export function FireworksCanvas({ active }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!active || reduced) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const sparks = [];
    const burst = () => {
      const x = 40 + Math.random() * (canvas.width - 80);
      const y = 50 + Math.random() * (canvas.height * 0.45);
      const colors = ["#ffd166", "#ff4d7a", "#fff", "#ff8fab", "#f4a261"];
      const n = window.innerWidth < 768 ? 28 : 46;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        const sp = 1.2 + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          c: colors[i % colors.length],
        });
      }
    };

    let last = 0;
    const draw = (t) => {
      if (t - last > (window.innerWidth < 768 ? 900 : 650)) {
        burst();
        last = t;
      }
      ctx.fillStyle = "rgba(10, 4, 12, 0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.018;
        s.life -= 0.012;
        if (s.life <= 0) sparks.splice(i, 1);
        else {
          ctx.globalAlpha = s.life;
          ctx.fillStyle = s.c;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, reduced]);

  if (!active || reduced) return null;
  return <canvas ref={ref} className="fx-canvas fireworks" aria-hidden="true" />;
}
