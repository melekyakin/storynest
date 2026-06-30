import type { CharacterProfile, StoryScene } from "@/types";

export interface SceneImageContext {
  parentPrompt: string;
  storyTitle: string;
  characterProfiles: CharacterProfile[];
  sceneIndex: number;
  totalScenes: number;
}

function buildIllustrationPrompt(
  scene: StoryScene,
  context: SceneImageContext
): string {
  const characterDesc = scene.characters
    .map((c) => {
      const profile = context.characterProfiles.find(
        (p) => p.name.toLowerCase() === c.name.toLowerCase()
      );
      return `${c.name} (${profile?.appearance || profile?.description || c.name}): ${c.action}, feeling ${c.emotion}, position ${c.position}`;
    })
    .join("; ");

  return [
    "Children's storybook illustration, digital painting, soft warm colors, whimsical Pixar-inspired style.",
    "Safe for children ages 3-10. No text, no words, no letters, no watermarks in the image.",
    `Story: "${context.storyTitle}".`,
    context.parentPrompt && `Parent's idea: "${context.parentPrompt.slice(0, 200)}".`,
    `Scene ${context.sceneIndex + 1} of ${context.totalScenes}: "${scene.title}".`,
    `Setting: ${scene.background}.`,
    characterDesc && `Characters: ${characterDesc}.`,
    scene.animationInstructions && `Action: ${scene.animationInstructions}.`,
    `Camera: ${scene.cameraAngle} shot.`,
    "Vibrant, detailed, cinematic lighting, expressive characters.",
  ]
    .filter(Boolean)
    .join(" ");
}

async function fetchImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
    if (!res.ok) return null;
    const buffer = await res.arrayBuffer();
    const contentType = res.headers.get("content-type") || "image/png";
    const base64 = Buffer.from(buffer).toString("base64");
    return `data:${contentType};base64,${base64}`;
  } catch {
    return null;
  }
}

async function generateWithDalle(
  prompt: string,
  apiKey: string
): Promise<string | null> {
  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: prompt.slice(0, 4000),
        n: 1,
        size: "1792x1024",
        quality: "standard",
        style: "vivid",
      }),
      signal: AbortSignal.timeout(90000),
    });

    if (!response.ok) {
      console.error("DALL-E error:", await response.text());
      return null;
    }

    const data = await response.json();
    const url = data.data?.[0]?.url as string | undefined;
    if (!url) return null;

    return fetchImageAsDataUrl(url);
  } catch (err) {
    console.error("DALL-E generation failed:", err);
    return null;
  }
}

function generateWithPollinations(
  prompt: string,
  seed: number
): string {
  const encoded = encodeURIComponent(prompt.slice(0, 800));
  return `https://image.pollinations.ai/prompt/${encoded}?width=1280&height=720&nologo=true&seed=${seed}&model=flux`;
}

export async function generateSceneImage(
  scene: StoryScene,
  context: SceneImageContext,
  apiKey?: string
): Promise<string> {
  const prompt = buildIllustrationPrompt(scene, context);

  if (apiKey) {
    const dalleImage = await generateWithDalle(prompt, apiKey);
    if (dalleImage) return dalleImage;
  }

  return generateWithPollinations(prompt, context.sceneIndex + 1);
}
