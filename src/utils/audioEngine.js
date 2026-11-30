/**
 * audioEngine.js
 * Web Audio API murni — Sintesis melodi "Happy Birthday" lembut bergaya music box
 * secara berulang (loop). Tanpa file atau tautan MP3 eksternal.
 */

let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let isMutedState = false;
let loopTimerId = null;
let scheduledNodes = [];

const DEFAULT_VOLUME = 0.28;

/** Inisialisasi atau dapatkan AudioContext secara lazy */
function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(isMutedState ? 0.0001 : DEFAULT_VOLUME, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Memainkan satu nada lembut dengan oscillator ganda (sine + triangle overtone).
 */
function playNote(ctx, frequency, startTime, duration) {
  const oscMain = ctx.createOscillator();
  const gainMain = ctx.createGain();
  oscMain.type = 'sine';
  oscMain.frequency.setValueAtTime(frequency, startTime);

  gainMain.gain.setValueAtTime(0.0001, startTime);
  gainMain.gain.linearRampToValueAtTime(0.38, startTime + 0.025);
  gainMain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.95);

  oscMain.connect(gainMain);
  gainMain.connect(masterGain);
  oscMain.start(startTime);
  oscMain.stop(startTime + duration);

  // Overtone lembut (oktaf atas) untuk karakter music box
  const oscTone = ctx.createOscillator();
  const gainTone = ctx.createGain();
  oscTone.type = 'triangle';
  oscTone.frequency.setValueAtTime(frequency * 2, startTime);

  gainTone.gain.setValueAtTime(0.0001, startTime);
  gainTone.gain.linearRampToValueAtTime(0.1, startTime + 0.02);
  gainTone.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.7);

  oscTone.connect(gainTone);
  gainTone.connect(masterGain);
  oscTone.start(startTime);
  oscTone.stop(startTime + duration);

  const cleanup = () => {
    scheduledNodes = scheduledNodes.filter((n) => n !== oscMain && n !== oscTone);
  };
  oscMain.onended = cleanup;

  scheduledNodes.push(oscMain, oscTone);
}

/** Notasi melodi Happy Birthday (frekuensi Hz, durasi dalam ketukan) */
const HAPPY_BIRTHDAY_MELODY = [
  // "Hap-py Birth-day to you"
  { freq: 261.63, dur: 0.35 },
  { freq: 261.63, dur: 0.15 },
  { freq: 293.66, dur: 0.5 },
  { freq: 261.63, dur: 0.5 },
  { freq: 349.23, dur: 0.5 },
  { freq: 329.63, dur: 0.9 },
  { freq: 0, dur: 0.25 },

  // "Hap-py Birth-day to you"
  { freq: 261.63, dur: 0.35 },
  { freq: 261.63, dur: 0.15 },
  { freq: 293.66, dur: 0.5 },
  { freq: 261.63, dur: 0.5 },
  { freq: 392.0, dur: 0.5 },
  { freq: 349.23, dur: 0.9 },
  { freq: 0, dur: 0.25 },

  // "Hap-py Birth-day dear [Name]"
  { freq: 261.63, dur: 0.35 },
  { freq: 261.63, dur: 0.15 },
  { freq: 523.25, dur: 0.5 },
  { freq: 440.0, dur: 0.5 },
  { freq: 349.23, dur: 0.5 },
  { freq: 329.63, dur: 0.45 },
  { freq: 293.66, dur: 0.85 },
  { freq: 0, dur: 0.25 },

  // "Hap-py Birth-day to you"
  { freq: 466.16, dur: 0.35 },
  { freq: 466.16, dur: 0.15 },
  { freq: 440.0, dur: 0.5 },
  { freq: 349.23, dur: 0.5 },
  { freq: 392.0, dur: 0.5 },
  { freq: 349.23, dur: 1.1 },
  { freq: 0, dur: 0.6 },
];

function scheduleNextLoop(ctx, startOffset = 0.08) {
  if (!isPlaying) return;

  const BPM = 104;
  const beatDur = 60 / BPM;
  let currentTime = ctx.currentTime + startOffset;
  let totalDur = 0;

  HAPPY_BIRTHDAY_MELODY.forEach(({ freq, dur }) => {
    const noteDur = dur * beatDur;
    if (freq > 0) {
      playNote(ctx, freq, currentTime, noteDur * 0.92);
    }
    currentTime += noteDur;
    totalDur += noteDur;
  });

  clearTimeout(loopTimerId);
  loopTimerId = setTimeout(() => {
    if (isPlaying) {
      scheduleNextLoop(ctx, 0.05);
    }
  }, Math.max(100, (totalDur - 0.12) * 1000));
}

/** Mulai memutar melodi latar secara berulang (loop) */
export function startMusic() {
  const ctx = ensureAudioContext();
  if (masterGain) {
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.setValueAtTime(
      isMutedState ? 0.0001 : DEFAULT_VOLUME,
      ctx.currentTime
    );
  }

  if (isPlaying) return;
  isPlaying = true;
  scheduleNextLoop(ctx, 0.08);
}

/** Hentikan melodi dan bersihkan node terjadwal */
export function stopMusic() {
  isPlaying = false;
  clearTimeout(loopTimerId);
  loopTimerId = null;

  scheduledNodes.forEach((node) => {
    try {
      node.stop();
    } catch (_) {
      // Abaikan jika node sudah berhenti
    }
  });
  scheduledNodes = [];
}

/** Mengatur status mute tanpa menghentikan timeline melodi */
export function setMuted(muted) {
  isMutedState = Boolean(muted);
  if (!audioCtx || !masterGain) return;

  const now = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value || 0.0001, now);
  masterGain.gain.exponentialRampToValueAtTime(
    isMutedState ? 0.0001 : DEFAULT_VOLUME,
    now + 0.12
  );
}

/** Toggle antara mute dan unmute */
export function toggleMute() {
  setMuted(!isMutedState);
  return isMutedState;
}

/** Efek chime lembut saat interaksi penting (misal buka kado / semua lilin padam) */
export function playChime() {
  if (isMutedState) return;
  const ctx = ensureAudioContext();
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
    playNote(ctx, freq, now + idx * 0.07, 0.45);
  });
}

export function getAudioState() {
  return { isPlaying, isMuted: isMutedState };
}
