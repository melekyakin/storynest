import type { CharacterProfile, StoryScene } from "@/types";

export interface SceneTheme {
  gradient: string;
  elements: string[];
  mood: string;
}

export interface CharacterVisual {
  emoji: string;
  color: string;
  accessory?: string;
}

const BACKGROUND_KEYWORDS: { keys: string[]; theme: SceneTheme }[] = [
  {
    keys: ["bedroom", "room", "yatak", "oda", "uyku", "sabah", "morning", "wake"],
    theme: {
      gradient: "from-amber-200 via-orange-100 to-sky-300",
      elements: ["☀️", "🪟", "🛏️"],
      mood: "warm",
    },
  },
  {
    keys: ["bathroom", "banyo", "diş", "brush", "fırça", "tooth"],
    theme: {
      gradient: "from-cyan-200 via-blue-100 to-teal-200",
      elements: ["🪥", "💧", "✨"],
      mood: "fresh",
    },
  },
  {
    keys: ["park", "garden", "bahçe", "outdoor", "güneş", "sunny", "grass"],
    theme: {
      gradient: "from-green-300 via-lime-200 to-emerald-300",
      elements: ["🌳", "🌸", "☀️"],
      mood: "happy",
    },
  },
  {
    keys: ["space", "uzay", "star", "yıldız", "rocket", "roket", "moon", "ay"],
    theme: {
      gradient: "from-indigo-900 via-purple-900 to-violet-950",
      elements: ["⭐", "🌙", "🚀"],
      mood: "magical",
    },
  },
  {
    keys: ["kitchen", "mutfak", "eat", "yemek", "food"],
    theme: {
      gradient: "from-yellow-200 via-amber-100 to-orange-200",
      elements: ["🍎", "🥗", "🍽️"],
      mood: "cozy",
    },
  },
  {
    keys: ["school", "okul", "class", "sınıf", "learn", "öğren"],
    theme: {
      gradient: "from-sky-200 via-blue-100 to-indigo-200",
      elements: ["📚", "✏️", "🎒"],
      mood: "curious",
    },
  },
  {
    keys: ["forest", "orman", "tree", "ağaç", "nature", "doğa"],
    theme: {
      gradient: "from-emerald-400 via-green-300 to-lime-300",
      elements: ["🌲", "🦋", "🍃"],
      mood: "peaceful",
    },
  },
  {
    keys: ["night", "gece", "dream", "rüya", "bedtime", "uyku"],
    theme: {
      gradient: "from-indigo-950 via-purple-900 to-blue-950",
      elements: ["🌙", "⭐", "💫"],
      mood: "calm",
    },
  },
];

const CHARACTER_TYPES: Record<string, CharacterVisual> = {
  human: { emoji: "🧒", color: "from-pink-400 to-rose-400" },
  animal: { emoji: "🐰", color: "from-gray-100 to-gray-200" },
  fantasy: { emoji: "🧚", color: "from-violet-400 to-fuchsia-400" },
  rabbit: { emoji: "🐰", color: "from-white to-gray-100" },
  cat: { emoji: "🐱", color: "from-orange-300 to-amber-300" },
  dog: { emoji: "🐶", color: "from-amber-400 to-yellow-400" },
  bear: { emoji: "🐻", color: "from-amber-600 to-amber-500" },
  bird: { emoji: "🐦", color: "from-sky-400 to-blue-400" },
  squirrel: { emoji: "🐿️", color: "from-orange-400 to-amber-500" },
};

const EMOTION_ANIMATION: Record<string, string> = {
  happy: "bounce",
  excited: "pulse",
  curious: "wiggle",
  surprised: "pop",
  thoughtful: "sway",
  sleepy: "float",
  sad: "droop",
};

const ACTION_ANIMATION: Record<string, string> = {
  waving: "wave",
  wave: "wave",
  hopping: "hop",
  hop: "hop",
  jumping: "hop",
  brushing: "brush",
  brush: "brush",
  smiling: "bounce",
  smile: "bounce",
  running: "run",
  run: "run",
  sleeping: "float",
  sleep: "float",
  stretching: "stretch",
  stretch: "stretch",
  dancing: "dance",
  dance: "dance",
};

export function resolveSceneTheme(background: string, title: string): SceneTheme {
  const text = `${background} ${title}`.toLowerCase();
  for (const entry of BACKGROUND_KEYWORDS) {
    if (entry.keys.some((k) => text.includes(k))) {
      return entry.theme;
    }
  }
  return {
    gradient: "from-violet-400 via-purple-400 to-fuchsia-400",
    elements: ["✨", "🌈", "⭐"],
    mood: "playful",
  };
}

export function resolveCharacterVisual(
  name: string,
  profiles: CharacterProfile[]
): CharacterVisual {
  const profile = profiles.find(
    (p) => p.name.toLowerCase() === name.toLowerCase()
  );
  const text = `${profile?.type || ""} ${profile?.appearance || ""} ${profile?.description || ""} ${name}`.toLowerCase();

  for (const [key, visual] of Object.entries(CHARACTER_TYPES)) {
    if (key !== "human" && key !== "animal" && key !== "fantasy" && text.includes(key)) {
      return visual;
    }
  }
  if (text.includes("tavşan") || text.includes("rabbit") || text.includes("bunny")) {
    return CHARACTER_TYPES.rabbit;
  }
  if (text.includes("human") || text.includes("çocuk") || text.includes("child") || text.includes("kız") || text.includes("oğul")) {
    return { ...CHARACTER_TYPES.human, emoji: "👧" };
  }
  if (profile?.type === "animal") return CHARACTER_TYPES.animal;
  if (profile?.type === "fantasy") return CHARACTER_TYPES.fantasy;
  return CHARACTER_TYPES.human;
}

export function getCharacterAnimation(action: string, emotion: string): string {
  const actionLower = action.toLowerCase();
  for (const [key, anim] of Object.entries(ACTION_ANIMATION)) {
    if (actionLower.includes(key)) return anim;
  }
  return EMOTION_ANIMATION[emotion] || "bounce";
}

export interface EnrichedScene extends StoryScene {
  backgroundTheme: SceneTheme;
  narrationAudio?: string;
  imageUrl?: string;
}

export function enrichScene(scene: StoryScene, narrationAudio?: string | null): EnrichedScene {
  return {
    ...scene,
    backgroundTheme: resolveSceneTheme(scene.background, scene.title),
    narrationAudio: narrationAudio || undefined,
    imageUrl: scene.imageUrl,
  };
}
