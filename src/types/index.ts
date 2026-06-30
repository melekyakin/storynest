export interface StoryScene {
  id: number;
  title: string;
  narration: string;
  background: string;
  characters: SceneCharacter[];
  cameraAngle: string;
  emotions: Record<string, string>;
  animationInstructions: string;
  soundEffects: string[];
  duration: number;
  imageUrl?: string;
  audioDuration?: number;
}

export interface SceneCharacter {
  name: string;
  position: "left" | "center" | "right";
  action: string;
  emotion: string;
}

export interface GeneratedStory {
  title: string;
  fullStory: string;
  educationalObjective: string;
  moralOfTheStory: string;
  readingDifficulty: string;
  estimatedAge: number;
  scenes: StoryScene[];
  characterProfiles: CharacterProfile[];
}

export interface CharacterProfile {
  name: string;
  type: string;
  description: string;
  personality: string;
  appearance: string;
  voiceSuggestion: string;
}

export interface StoryGenerationRequest {
  prompt: string;
  childName?: string;
  childAge: number;
  characters?: string[];
  educationalGoal?: string;
  storyLength: number;
  language: string;
  moralLesson?: string;
  learningGoals?: string[];
  templateCategory?: string;
  voiceType?: string;
}

export interface SafetyCheckResult {
  isSafe: boolean;
  score: number;
  flags: string[];
  sanitizedContent?: string;
  replacements?: { original: string; replacement: string }[];
}

export interface AnimationTimeline {
  storyId: string;
  totalDuration: number;
  scenes: StoryScene[];
  audioTracks: AudioTrack[];
}

export interface AudioTrack {
  type: "narration" | "music" | "sfx";
  url?: string;
  startTime: number;
  duration: number;
  volume: number;
}

export interface DashboardStats {
  storiesCreated: number;
  videosWatched: number;
  favoriteTopics: string[];
  storiesToday: number;
  planLimit: number;
}
