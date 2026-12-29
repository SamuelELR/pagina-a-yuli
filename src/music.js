let audioCtx = null;
let master = null;
let playing = false;
let timers = [];
let onState = null;

function clearTimers() {
  timers.forEach((id) => clearTimeout(id));
  timers = [];
}

function tone(ctx, dest, freq, start, dur, type = "sine", gain = 0.07) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(gain, start + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g);
  g.connect(dest);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function scheduleLoop(ctx, dest) {
  const melody = [
    [261.63, 0.55],
    [329.63, 0.55],
    [392.0, 0.7],
    [523.25, 0.9],
    [493.88, 0.45],
    [440.0, 0.7],
    [392.0, 0.7],
    [349.23, 0.55],
    [329.63, 0.7],
    [293.66, 0.55],
    [261.63, 1.1],
    [0, 0.35],
    [329.63, 0.55],
    [392.0, 0.55],
    [440.0, 0.7],
    [523.25, 0.9],
    [587.33, 0.55],
    [523.25, 0.7],
    [440.0, 0.7],
    [392.0, 1.2],
  ];

  let t = ctx.currentTime + 0.05;
  melody.forEach(([freq, dur]) => {
    if (freq > 0) {
      tone(ctx, dest, freq, t, dur * 0.92, "triangle", 0.045);
      tone(ctx, dest, freq * 2, t, dur * 0.5, "sine", 0.012);
    }
    t += dur;
  });

  const pad = [261.63, 329.63, 392.0];
  pad.forEach((f) => tone(ctx, dest, f / 2, ctx.currentTime + 0.05, t - ctx.currentTime, "sine", 0.018));

  const loopMs = (t - ctx.currentTime) * 1000;
  const id = setTimeout(() => {
    if (playing && audioCtx) scheduleLoop(audioCtx, dest);
  }, loopMs - 40);
  timers.push(id);
}

export function isMusicPlaying() {
  return playing;
}

export function setMusicListener(fn) {
  onState = fn;
}

export async function toggleMusic() {
  if (playing) {
    stopMusic();
    return false;
  }
  return startMusic();
}

export async function startMusic() {
  if (playing) return true;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") await audioCtx.resume();
  master = audioCtx.createGain();
  master.gain.value = 0.55;
  master.connect(audioCtx.destination);
  playing = true;
  scheduleLoop(audioCtx, master);
  onState?.(true);
  return true;
}

export function stopMusic() {
  playing = false;
  clearTimers();
  if (master) {
    try {
      master.disconnect();
    } catch {
      /* ignore */
    }
    master = null;
  }
  onState?.(false);
}
