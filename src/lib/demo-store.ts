import type { EnrichedScene } from "@/lib/animation/scene-themes";
import type { GeneratedStory } from "@/types";

export interface DemoUser {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  plan: "FREE" | "PREMIUM";
  storiesToday: number;
  storiesResetAt: Date;
}

export interface DemoStory {
  id: string;
  userId: string;
  clerkId: string;
  title: string;
  prompt: string;
  fullStory: string;
  educationalGoal: string | null;
  moralLesson: string | null;
  language: string;
  voiceType?: string;
  scenes: EnrichedScene[];
  characterProfiles: GeneratedStory["characterProfiles"];
  safetyScore: number;
  safetyFlags: string[];
  duration: number;
  status: "READY";
  watchCount: number;
  createdAt: Date;
}

type DemoStore = {
  users: Map<string, DemoUser>;
  stories: Map<string, DemoStory>;
};

const globalStore = globalThis as unknown as { __demoStore?: DemoStore };

function getStore(): DemoStore {
  if (!globalStore.__demoStore) {
    globalStore.__demoStore = { users: new Map(), stories: new Map() };
  }
  return globalStore.__demoStore;
}

export function getDemoUser(clerkId: string): DemoUser | undefined {
  return getStore().users.get(clerkId);
}

export function upsertDemoUser(data: {
  clerkId: string;
  email: string;
  name?: string | null;
}): DemoUser {
  const store = getStore();
  const existing = store.users.get(data.clerkId);
  if (existing) return existing;

  const user: DemoUser = {
    id: `demo_${data.clerkId}`,
    clerkId: data.clerkId,
    email: data.email,
    name: data.name ?? null,
    plan: "FREE",
    storiesToday: 0,
    storiesResetAt: new Date(),
  };
  store.users.set(data.clerkId, user);
  return user;
}

export function checkDemoStoryLimit(user: DemoUser) {
  const now = new Date();
  const isNewDay = now.toDateString() !== user.storiesResetAt.toDateString();

  if (isNewDay) {
    user.storiesToday = 0;
    user.storiesResetAt = now;
  }

  const remaining = 3 - user.storiesToday;
  return { allowed: remaining > 0, remaining: Math.max(0, remaining) };
}

export function incrementDemoStoryCount(user: DemoUser) {
  user.storiesToday += 1;
}

export function saveDemoStory(
  user: DemoUser,
  data: Omit<DemoStory, "id" | "userId" | "clerkId" | "watchCount" | "createdAt" | "status">
): DemoStory {
  const story: DemoStory = {
    ...data,
    id: `demo_story_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    userId: user.id,
    clerkId: user.clerkId,
    status: "READY",
    watchCount: 0,
    createdAt: new Date(),
  };
  getStore().stories.set(story.id, story);
  return story;
}

export function getDemoStory(id: string, clerkId: string): DemoStory | undefined {
  const story = getStore().stories.get(id);
  if (!story || story.clerkId !== clerkId) return undefined;
  story.watchCount += 1;
  return story;
}
