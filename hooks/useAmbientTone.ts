"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type AmbientNodes = {
  context: AudioContext;
  gain: GainNode;
  oscillators: OscillatorNode[];
};

export function useAmbientTone() {
  const [enabled, setEnabled] = useState(false);
  const nodesRef = useRef<AmbientNodes | null>(null);

  const stop = useCallback(() => {
    const nodes = nodesRef.current;
    if (!nodes) return;

    const now = nodes.context.currentTime;
    nodes.gain.gain.cancelScheduledValues(now);
    nodes.gain.gain.linearRampToValueAtTime(0, now + 0.35);
    window.setTimeout(() => {
      nodes.oscillators.forEach((oscillator) => oscillator.stop());
      void nodes.context.close();
    }, 420);
    nodesRef.current = null;
  }, []);

  const start = useCallback(async () => {
    if (nodesRef.current) return;

    const AudioContextConstructor =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextConstructor) return;

    const context = new AudioContextConstructor();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    const oscillators = [146.83, 220, 329.63].map((frequency, index) => {
      const oscillator = context.createOscillator();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3;
      oscillator.connect(filter);
      oscillator.start();
      return oscillator;
    });

    filter.type = "lowpass";
    filter.frequency.value = 640;
    gain.gain.value = 0;
    filter.connect(gain);
    gain.connect(context.destination);
    gain.gain.linearRampToValueAtTime(0.035, context.currentTime + 1.2);

    nodesRef.current = { context, gain, oscillators };
  }, []);

  const toggle = useCallback(async () => {
    if (enabled) {
      setEnabled(false);
      stop();
      return;
    }

    await start();
    setEnabled(true);
  }, [enabled, start, stop]);

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return { ambientEnabled: enabled, toggleAmbient: toggle, stopAmbient: stop };
}
