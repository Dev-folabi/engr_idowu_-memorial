"use client";

import { useRef, useState } from "react";
import { Icon } from "../ui/Icon";

const CHORDS = [
  [220, 277.18, 329.63, 415.3],
  [196, 246.94, 293.66, 369.99],
  [174.61, 220, 261.63, 329.63],
  [196, 246.94, 329.63, 392],
];

/** A gentle generative pad made with the Web Audio API — off until the visitor turns it on. */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ref = useRef<{ ac: AudioContext; master: GainNode; timer?: ReturnType<typeof setInterval>; ci: number } | null>(null);

  const voice = (ac: AudioContext, master: GainNode, freq: number, when: number, dur: number) => {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain(), f = ac.createBiquadFilter();
    o.type = "sine"; o2.type = "triangle";
    o.frequency.value = freq; o2.frequency.value = freq * 2.001;
    f.type = "lowpass"; f.frequency.value = 900; g2.gain.value = 0.25;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(0.05, when + dur * 0.4);
    g.gain.linearRampToValueAtTime(0, when + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(f); f.connect(master);
    o.start(when); o2.start(when); o.stop(when + dur + 0.1); o2.stop(when + dur + 0.1);
  };

  const toggle = () => {
    if (!ref.current) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      const ac = new Ctor();
      const master = ac.createGain();
      master.gain.value = 0;
      master.connect(ac.destination);
      ref.current = { ac, master, ci: 0 };
    }
    const s = ref.current;
    const step = () => {
      CHORDS[s.ci % CHORDS.length].forEach((fr, i) => voice(s.ac, s.master, fr / 2, s.ac.currentTime + i * 0.35, 9));
      s.ci++;
    };
    if (!on) {
      void s.ac.resume();
      s.master.gain.cancelScheduledValues(s.ac.currentTime);
      s.master.gain.linearRampToValueAtTime(0.9, s.ac.currentTime + 2);
      step();
      s.timer = setInterval(step, 7000);
    } else {
      s.master.gain.linearRampToValueAtTime(0, s.ac.currentTime + 1.5);
      clearInterval(s.timer);
    }
    setOn(!on);
  };

  return (
    <button className="icon-btn" onClick={toggle} aria-pressed={on} aria-label={on ? "Pause ambient sound" : "Play gentle ambient sound"}>
      <Icon name={on ? "sound" : "mute"} />
    </button>
  );
}
