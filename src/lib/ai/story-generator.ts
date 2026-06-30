import type { GeneratedStory, StoryGenerationRequest } from "@/types";
import { SAFETY_SYSTEM_PROMPT } from "./safety";

const STORY_SYSTEM_PROMPT = `${SAFETY_SYSTEM_PROMPT}

You are also an expert children's story writer and animator. Create engaging, educational animated stories.

Return a JSON object with this exact structure:
{
  "title": "Story title",
  "fullStory": "Complete story text with paragraphs",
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
      "appearance": "Visual appearance for animation",
      "voiceSuggestion": "Voice type suggestion"
    }
  ],
  "scenes": [
    {
      "id": 1,
      "title": "Scene title",
      "narration": "Narration text for this scene",
      "background": "Background description for animation",
      "characters": [
        {
          "name": "Character name",
          "position": "left|center|right",
          "action": "What they're doing",
          "emotion": "happy|curious|surprised|thoughtful|excited"
        }
      ],
      "cameraAngle": "wide|close-up|medium",
      "emotions": {"characterName": "emotion"},
      "animationInstructions": "How to animate this scene",
      "soundEffects": ["effect1", "effect2"],
      "duration": 15
    }
  ]
}`;

export async function generateStory(
  request: StoryGenerationRequest,
  apiKey?: string
): Promise<GeneratedStory> {
  if (!apiKey) {
    return generateDemoStory(request);
  }

  const userPrompt = buildStoryPrompt(request);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: STORY_SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 4000,
    }),
  });

  if (!response.ok) {
    throw new Error(`Story generation failed: ${response.statusText}`);
  }

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content) as GeneratedStory;
}

function buildStoryPrompt(request: StoryGenerationRequest): string {
  const parts = [
    `Create a ${request.storyLength}-minute animated story for a ${request.childAge}-year-old child.`,
    request.childName && `The child's name is ${request.childName}.`,
    request.prompt && `Story request: ${request.prompt}`,
    request.characters?.length && `Include these characters: ${request.characters.join(", ")}.`,
    request.educationalGoal && `Educational goal: ${request.educationalGoal}.`,
    request.moralLesson && `Moral lesson: ${request.moralLesson}.`,
    request.learningGoals?.length && `Learning goals: ${request.learningGoals.join(", ")}.`,
    request.templateCategory && `Category: ${request.templateCategory}.`,
    `Language: ${request.language}. Write all content in this language.`,
    `Create ${Math.ceil(request.storyLength * 2)} scenes, each 15-30 seconds.`,
    "Make it funny, engaging, and age-appropriate with a happy ending.",
  ].filter(Boolean);

  return parts.join("\n");
}

function generateDemoStory(request: StoryGenerationRequest): GeneratedStory {
  const childName = request.childName || "Ali";
  const isTurkish = request.language === "TURKISH";

  if (isTurkish) {
    return {
      title: `${childName} ve Diş Fırçalama Macerası`,
      fullStory: `Bir varmış bir yokmuş, ${childName} adında sevimli bir çocuk varmış. ${childName} dişlerini fırçalamayı hiç sevmezmiş.\n\nBir gün, tavşan arkadaşı Pamuk gelmiş. "Dişlerini fırçalamazsan, minik canavarlar gelir!" demiş şaka yaparak.\n\n${childName} gülmüş ama sonra düşünmüş. Dişlerini fırçalayınca ne kadar temiz ve parlak olduğunu görünce çok mutlu olmuş.\n\nO günden sonra her sabah ve akşam dişlerini fırçalamayı unutmamış. Pamuk da her zaman yanında olmuş.`,
      educationalObjective: "Diş fırçalamanın önemi ve ağız sağlığı",
      moralOfTheStory: "Dişlerimizi her gün fırçalamak sağlıklı ve mutlu olmamızı sağlar",
      readingDifficulty: "easy",
      estimatedAge: request.childAge,
      characterProfiles: [
        {
          name: childName,
          type: "human",
          description: `${request.childAge} yaşında sevimli bir çocuk`,
          personality: "Meraklı, eğlenceli, biraz tembel",
          appearance: "Renkli kıyafetler, gülümseyen yüz",
          voiceSuggestion: "FEMALE",
        },
        {
          name: "Pamuk",
          type: "animal",
          description: "Beyaz tüylü sevimli tavşan",
          personality: "Neşeli, bilge, yardımsever",
          appearance: "Beyaz tüyler, pembe kulaklar, havuç",
          voiceSuggestion: "ANIMAL",
        },
      ],
      scenes: [
        {
          id: 1,
          title: "Sabah Uyanış",
          narration: `${childName} sabah uyandı ve güneşin içeri süzüldüğünü gördü.`,
          background: "Renkli çocuk odası, sabah güneşi",
          characters: [{ name: childName, position: "center", action: "stretching", emotion: "sleepy" }],
          cameraAngle: "medium",
          emotions: { [childName]: "sleepy" },
          animationInstructions: "Child stretches and yawns",
          soundEffects: ["birds chirping", "alarm clock"],
          duration: 15,
        },
        {
          id: 2,
          title: "Pamuk Geliyor",
          narration: `Kapı çaldı. Pamuk tavşan gülümseyerek içeri girdi.`,
          background: "Çocuk odası kapısı",
          characters: [
            { name: childName, position: "left", action: "waving", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "hopping in", emotion: "excited" },
          ],
          cameraAngle: "wide",
          emotions: { [childName]: "happy", Pamuk: "excited" },
          animationInstructions: "Rabbit hops in energetically",
          soundEffects: ["door knock", "happy music"],
          duration: 20,
        },
        {
          id: 3,
          title: "Diş Fırçalama Zamanı",
          narration: `${childName} ve Pamuk birlikte dişlerini fırçaladılar. Dişler parladı!`,
          background: "Banyo, renkli diş fırçaları",
          characters: [
            { name: childName, position: "center", action: "brushing teeth", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "brushing", emotion: "happy" },
          ],
          cameraAngle: "close-up",
          emotions: { [childName]: "happy", Pamuk: "happy" },
          animationInstructions: "Brushing teeth with sparkles",
          soundEffects: ["brushing sounds", "sparkle"],
          duration: 25,
        },
        {
          id: 4,
          title: "Mutlu Son",
          narration: `${childName} artık diş fırçalamayı çok seviyor! Her gün parlayan dişlerle gülümsüyor.`,
          background: "Park, güneşli gün",
          characters: [
            { name: childName, position: "center", action: "smiling big", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "thumbs up", emotion: "happy" },
          ],
          cameraAngle: "wide",
          emotions: { [childName]: "happy", Pamuk: "happy" },
          animationInstructions: "Happy ending with confetti",
          soundEffects: ["cheering", "happy music"],
          duration: 20,
        },
      ],
    };
  }

  return {
    title: `${childName} and the Brushing Adventure`,
    fullStory: `Once upon a time, there was a wonderful child named ${childName} who didn't like brushing teeth.\n\nOne day, a friendly rabbit named Cotton came to visit. "If you don't brush, tiny sugar monsters might visit!" Cotton said with a giggle.\n\n${childName} laughed but then thought about it. After brushing, the teeth were so clean and shiny!\n\nFrom that day on, ${childName} never forgot to brush teeth every morning and evening. Cotton was always there to help.`,
    educationalObjective: "Importance of brushing teeth and oral hygiene",
    moralOfTheStory: "Brushing our teeth every day keeps us healthy and happy",
    readingDifficulty: "easy",
    estimatedAge: request.childAge,
    characterProfiles: [
      {
        name: childName,
        type: "human",
        description: `A ${request.childAge}-year-old cheerful child`,
        personality: "Curious, playful, a bit lazy",
        appearance: "Colorful clothes, smiling face",
        voiceSuggestion: "FEMALE",
      },
      {
        name: "Cotton",
        type: "animal",
        description: "A fluffy white rabbit",
        personality: "Cheerful, wise, helpful",
        appearance: "White fur, pink ears, carrot",
        voiceSuggestion: "ANIMAL",
      },
    ],
    scenes: [
      {
        id: 1,
        title: "Morning Wake Up",
        narration: `${childName} woke up and saw the sunshine streaming in.`,
        background: "Colorful bedroom, morning light",
        characters: [{ name: childName, position: "center", action: "stretching", emotion: "sleepy" }],
        cameraAngle: "medium",
        emotions: { [childName]: "sleepy" },
        animationInstructions: "Child stretches and yawns",
        soundEffects: ["birds chirping", "alarm clock"],
        duration: 15,
      },
      {
        id: 2,
        title: "Cotton Arrives",
        narration: `There was a knock at the door. Cotton the rabbit hopped in with a smile.`,
        background: "Bedroom door",
        characters: [
          { name: childName, position: "left", action: "waving", emotion: "happy" },
          { name: "Cotton", position: "right", action: "hopping in", emotion: "excited" },
        ],
        cameraAngle: "wide",
        emotions: { [childName]: "happy", Cotton: "excited" },
        animationInstructions: "Rabbit hops in energetically",
        soundEffects: ["door knock", "happy music"],
        duration: 20,
      },
      {
        id: 3,
        title: "Brushing Time",
        narration: `${childName} and Cotton brushed their teeth together. The teeth sparkled!`,
        background: "Bathroom with colorful toothbrushes",
        characters: [
          { name: childName, position: "center", action: "brushing teeth", emotion: "happy" },
          { name: "Cotton", position: "right", action: "brushing", emotion: "happy" },
        ],
        cameraAngle: "close-up",
        emotions: { [childName]: "happy", Cotton: "happy" },
        animationInstructions: "Brushing teeth with sparkles",
        soundEffects: ["brushing sounds", "sparkle"],
        duration: 25,
      },
      {
        id: 4,
        title: "Happy Ending",
        narration: `${childName} now loves brushing teeth! Every day with a shining smile.`,
        background: "Sunny park",
        characters: [
          { name: childName, position: "center", action: "smiling big", emotion: "happy" },
          { name: "Cotton", position: "right", action: "thumbs up", emotion: "happy" },
        ],
        cameraAngle: "wide",
        emotions: { [childName]: "happy", Cotton: "happy" },
        animationInstructions: "Happy ending with confetti",
        soundEffects: ["cheering", "happy music"],
        duration: 20,
      },
    ],
  };
}
