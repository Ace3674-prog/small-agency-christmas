import { useCallback, useEffect, useRef, useState } from "react";

// A tiny music box that plays "Jingle Bells" with the Web Audio API, so no audio file is downloaded.
const N: Record<string, number> = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
const MELODY: [string, number][] = [
  ["E", 1], ["E", 1], ["E", 2], ["E", 1], ["E", 1], ["E", 2],
  ["E", 1], ["G", 1], ["C", 1.5], ["D", 0.5], ["E", 4],
  ["F", 1], ["F", 1], ["F", 1.5], ["F", 0.5], ["F", 1], ["E", 1], ["E", 1], ["E", 0.5], ["E", 0.5],
  ["E", 1], ["D", 1], ["D", 1], ["E", 1], ["D", 2], ["G", 2],
];
const BEAT = 0.32;

export function useMusicBox() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    void ctxRef.current?.close();
    ctxRef.current = null;
    setPlaying(false);
  }, []);

  const start = useCallback(() => {
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.12;
    master.connect(ctx.destination);

    const loop = () => {
      let t = ctx.currentTime + 0.05;
      for (const [note, beats] of MELODY) {
        const freq = N[note];
        if (freq === undefined) continue;
        for (const [mult, vol] of [[1, 1], [2, 0.35]] as const) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = mult === 1 ? "triangle" : "sine";
          osc.frequency.value = freq * mult;
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(vol, t + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.5, beats * BEAT * 1.4));
          osc.connect(gain).connect(master);
          osc.start(t);
          osc.stop(t + Math.max(0.55, beats * BEAT * 1.5));
        }
        t += beats * BEAT;
      }
      const total = MELODY.reduce((sum, [, b]) => sum + b, 0) * BEAT;
      timerRef.current = window.setTimeout(loop, (total + 0.6) * 1000);
    };
    loop();
    setPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (ctxRef.current) stop();
    else start();
  }, [start, stop]);

  useEffect(() => stop, [stop]);

  return { playing, toggle };
}
