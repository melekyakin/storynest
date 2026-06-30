import { PDFParse } from "pdf-parse";
import type { GeneratedStory } from "@/types";
import { SAFETY_SYSTEM_PROMPT } from "./safety";

const BOOK_TO_STORY_PROMPT = `${SAFETY_SYSTEM_PROMPT}

You are an expert children's story adapter and animator. Convert book text into a child-safe animated story.

Return a JSON object with this exact structure:
{
  "title": "Story title",
  "fullStory": "Complete adapted story text",
  "educationalObjective": "What the child will learn",
  "moralOfTheStory": "The moral lesson",
  "readingDifficulty": "easy|medium|advanced",
  "estimatedAge": number,
  "characterProfiles": [
    {
      "name": "Character name",
      "type": "human|animal|fantasy",
      "description": "Brief description",
      "personality": "Personality traits",
      "appearance": "Detailed visual appearance for illustration",
      "voiceSuggestion": "FEMALE|MALE|ANIMAL"
    }
  ],
  "scenes": [
    {
      "id": 1,
      "title": "Scene title",
      "narration": "Narration text (2-4 sentences, spoken aloud)",
      "background": "Detailed background for illustration",
      "characters": [
        {
          "name": "Character name",
          "position": "left|center|right",
          "action": "What they're doing",
          "emotion": "happy|curious|surprised|thoughtful|excited"
        }
      ],
      "cameraAngle": "wide|close-up|medium",
      "emotions": {},
      "animationInstructions": "Visual action description for illustration",
      "soundEffects": ["effect1"],
      "duration": 15
    }
  ]
}`;

export async function extractBookText(
  buffer: Buffer,
  mimeType: string,
  filename: string
): Promise<string> {
  const lower = filename.toLowerCase();

  if (
    mimeType === "text/plain" ||
    lower.endsWith(".txt") ||
    lower.endsWith(".md")
  ) {
    return buffer.toString("utf-8").trim();
  }

  if (mimeType === "application/pdf" || lower.endsWith(".pdf")) {
    const parser = new PDFParse({ data: buffer });
    try {
      const result = await parser.getText();
      return result.text.trim();
    } finally {
      await parser.destroy();
    }
  }

  throw new Error("Desteklenmeyen dosya formatı. Lütfen PDF veya TXT yükleyin.");
}

export async function convertBookToStory(
  bookText: string,
  options: {
    childAge: number;
    language: string;
    storyLength: number;
    childName?: string;
    bookTitle?: string;
  },
  apiKey?: string
): Promise<GeneratedStory> {
  if (!apiKey) {
    throw new Error(
      "Kitap animasyonu için OPENAI_API_KEY gereklidir. .env dosyanıza ekleyin."
    );
  }

  const truncated = bookText.slice(0, 12000);
  const sceneCount = Math.min(Math.max(Math.ceil(options.storyLength * 2), 3), 8);

  const userPrompt = [
    `Adapt this book content into a ${sceneCount}-scene animated children's story for a ${options.childAge}-year-old.`,
    options.childName && `The child's name is ${options.childName}.`,
    options.bookTitle && `Book title: ${options.bookTitle}.`,
    `Language: ${options.language}. Write ALL content in this language.`,
    "Keep the core plot and characters from the book but make it age-appropriate, engaging, and safe.",
    "Each scene needs rich visual descriptions for AI illustration.",
    "Narration should be natural spoken language, 2-4 sentences per scene.",
    "\n--- BOOK TEXT ---\n",
    truncated,
    "\n--- END ---",
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: BOOK_TO_STORY_PROMPT },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 4000,
    }),
  });

  if (!response.ok) {
    throw new Error(`Kitap dönüştürme başarısız: ${response.statusText}`);
  }

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content) as GeneratedStory;
}
