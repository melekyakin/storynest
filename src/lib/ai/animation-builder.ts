import type { GeneratedStory } from "@/types";
import { generateNarrationAudio, estimateSpeechDuration } from "@/lib/ai/voice";
import { generateSceneImage } from "@/lib/ai/image-generator";
import { enrichScene, type EnrichedScene } from "@/lib/animation/scene-themes";

export interface AnimationPackage {
  scenes: EnrichedScene[];
  characterProfiles: GeneratedStory["characterProfiles"];
  totalDuration: number;
  hasAudio: boolean;
  hasImages: boolean;
}

export interface BuildAnimationOptions {
  voiceType: string;
  language: string;
  apiKey?: string;
  parentPrompt?: string;
  onProgress?: (step: string, current: number, total: number) => void;
}

export async function buildAnimationPackage(
  story: GeneratedStory,
  options: BuildAnimationOptions
): Promise<AnimationPackage> {
  const enrichedScenes: EnrichedScene[] = [];
  let hasAudio = false;
  let hasImages = false;
  const total = story.scenes.length;
  const parentPrompt = options.parentPrompt || story.title;

  for (let i = 0; i < story.scenes.length; i++) {
    const scene = story.scenes[i];
    options.onProgress?.("images", i + 1, total);

    const imageUrl = await generateSceneImage(
      scene,
      {
        parentPrompt,
        storyTitle: story.title,
        characterProfiles: story.characterProfiles,
        sceneIndex: i,
        totalScenes: total,
      },
      options.apiKey
    );

    if (imageUrl) hasImages = true;

    options.onProgress?.("voice", i + 1, total);

    const narration = await generateNarrationAudio(
      scene.narration,
      options.voiceType,
      options.language,
      options.apiKey
    );

    const duration =
      narration?.estimatedDuration ||
      estimateSpeechDuration(scene.narration, options.language);

    if (narration) hasAudio = true;

    enrichedScenes.push(
      enrichScene(
        { ...scene, duration, imageUrl },
        narration?.audio
      )
    );
  }

  const totalDuration = enrichedScenes.reduce(
    (acc, s) => acc + (s.duration || 15),
    0
  );

  return {
    scenes: enrichedScenes,
    characterProfiles: story.characterProfiles,
    totalDuration,
    hasAudio,
    hasImages,
  };
}
