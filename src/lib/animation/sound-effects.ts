export type SfxType = "chime" | "pop" | "whoosh" | "sparkle" | "door" | "cheer" | "nature";

const SFX_MAP: Record<string, SfxType> = {
  chirp: "nature",
  bird: "nature",
  birds: "nature",
  door: "door",
  knock: "door",
  sparkle: "sparkle",
  brush: "sparkle",
  cheer: "cheer",
  cheering: "cheer",
  happy: "cheer",
  music: "chime",
  alarm: "pop",
  whoosh: "whoosh",
  hop: "pop",
  jump: "whoosh",
};

export function resolveSfxType(effect: string): SfxType {
  const lower = effect.toLowerCase();
  for (const [key, type] of Object.entries(SFX_MAP)) {
    if (lower.includes(key)) return type;
  }
  return "chime";
}

export function playSoundEffect(type: SfxType, volume = 0.3) {
  if (typeof window === "undefined") return;

  try {
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.connect(gain);

    switch (type) {
      case "chime":
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(784, ctx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
        break;
      case "pop":
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
        break;
      case "whoosh":
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
        break;
      case "sparkle":
        [0, 0.08, 0.16].forEach((delay) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.value = 880 + Math.random() * 400;
          g.gain.setValueAtTime(volume * 0.5, ctx.currentTime + delay);
          g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + delay + 0.15);
          o.start(ctx.currentTime + delay);
          o.stop(ctx.currentTime + delay + 0.15);
        });
        break;
      case "door":
        osc.type = "square";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
        break;
      case "cheer":
        [262, 330, 392, 523].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.value = freq;
          g.gain.setValueAtTime(volume * 0.4, ctx.currentTime + i * 0.1);
          g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.1 + 0.3);
          o.start(ctx.currentTime + i * 0.1);
          o.stop(ctx.currentTime + i * 0.1 + 0.3);
        });
        break;
      case "nature":
        osc.type = "sine";
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
        break;
    }
  } catch {
    // AudioContext not available
  }
}

export function playBackgroundAmbience(mood: string, volume = 0.05): (() => void) | null {
  if (typeof window === "undefined") return null;
  try {
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = volume;
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = mood === "calm" || mood === "peaceful" ? 220 : 330;
    osc.connect(gain);
    osc.start();

    return () => {
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.stop(ctx.currentTime + 0.5);
    };
  } catch {
    return null;
  }
}
