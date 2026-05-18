"use client";

let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  audioContext ??= new AudioCtor();
  if (audioContext.state === "suspended") void audioContext.resume();
  return audioContext;
}

function tone(start: number, end: number, duration: number, delay = 0, type: OscillatorType = "square", volume = 0.16) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime + delay;
  osc.type = type;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.setValueAtTime(start, now);
  osc.frequency.exponentialRampToValueAtTime(end, now + duration);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.start(now);
  osc.stop(now + duration);
}

export function playJumpSound() {
  tone(300, 600, 0.2, 0, "square", 0.13);
}

export function playCoinSound() {
  tone(800, 1200, 0.055, 0, "triangle", 0.14);
  tone(1200, 1600, 0.06, 0.055, "triangle", 0.12);
}

export function playPowerSound() {
  tone(360, 720, 0.08, 0, "square", 0.11);
  tone(520, 980, 0.08, 0.08, "square", 0.11);
  tone(720, 1320, 0.11, 0.16, "square", 0.11);
}

export function playDeathSound() {
  tone(400, 100, 0.6, 0, "sine", 0.17);
}
