"use client";

import { useEffect } from "react";

export default function ButtonHoverSound() {
  useEffect(() => {
    let audioContext: AudioContext | null = null;
    let lastPlayed = 0;

    const playTick = () => {
      const now = window.performance.now();
      if (now - lastPlayed < 90) return;
      lastPlayed = now;

      audioContext ??= new AudioContext();
      void audioContext.resume();

      const oscillator = audioContext.createOscillator();
      const clickOscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const clickGain = audioContext.createGain();

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(1800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(980, audioContext.currentTime + 0.035);
      clickOscillator.type = "triangle";
      clickOscillator.frequency.setValueAtTime(3200, audioContext.currentTime);

      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.075, audioContext.currentTime + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.045);
      clickGain.gain.setValueAtTime(0.04, audioContext.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.018);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      clickOscillator.connect(clickGain);
      clickGain.connect(audioContext.destination);
      oscillator.start();
      clickOscillator.start();
      oscillator.stop(audioContext.currentTime + 0.05);
      clickOscillator.stop(audioContext.currentTime + 0.02);
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest(".button-shimmer");
      if (!button || button !== target.closest("a, button")) return;
      if (event.relatedTarget instanceof Node && button.contains(event.relatedTarget)) return;
      playTick();
    };

    document.addEventListener("pointerover", handlePointerOver);

    return () => {
      document.removeEventListener("pointerover", handlePointerOver);
      void audioContext?.close();
    };
  }, []);

  return null;
}
