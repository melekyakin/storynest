import { NextResponse } from "next/server";
import { z } from "zod";
import { getOrCreateUser, checkStoryLimit, incrementStoryCount } from "@/lib/auth";
import { generateStory } from "@/lib/ai/story-generator";
import { moderateWithAI } from "@/lib/ai/safety";
import { buildAnimationPackage } from "@/lib/ai/animation-builder";
import { getDemoUser, saveDemoStory } from "@/lib/demo-store";
import { isDatabaseConnectionError } from "@/lib/db-utils";
import { prisma } from "@/lib/prisma";
import type { Language, VoiceType } from "@prisma/client";

const generateSchema = z.object({
  prompt: z.string().optional(),
  childName: z.string().optional(),
  childAge: z.number().min(2).max(10),
  characters: z.array(z.string()).optional(),
  educationalGoal: z.string().optional(),
  moralLesson: z.string().optional(),
  storyLength: z.number().min(2).max(10).default(4),
  language: z.string().default("TURKISH"),
  voiceType: z.string().default("FEMALE"),
  learningGoals: z.array(z.string()).optional(),
  templateCategory: z.string().optional(),
});

export const maxDuration = 300;

export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser();
    if (!user) {
      return NextResponse.json({ message: "Oturum açmanız gerekiyor." }, { status: 401 });
    }

    const limit = await checkStoryLimit(user);
    if (!limit.allowed) {
      return NextResponse.json(
        { message: "Günlük hikaye limitine ulaştınız. Premium ile sınırsız hikaye oluşturabilirsiniz." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = generateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Geçersiz istek", errors: parsed.error.flatten() }, { status: 400 });
    }

    const data = parsed.data;

    if (data.prompt) {
      const promptSafety = await moderateWithAI(data.prompt, process.env.OPENAI_API_KEY);
      if (!promptSafety.isSafe && promptSafety.score < 60) {
        return NextResponse.json(
          { message: "İsteminiz çocuklar için uygun değil. Lütfen düzenleyip tekrar deneyin." },
          { status: 400 }
        );
      }
    }

    const story = await generateStory(
      {
        prompt: data.prompt || `Create a ${data.templateCategory || "fun"} story`,
        childName: data.childName,
        childAge: data.childAge,
        characters: data.characters,
        educationalGoal: data.educationalGoal,
        moralLesson: data.moralLesson,
        storyLength: data.storyLength,
        language: data.language,
        learningGoals: data.learningGoals,
        templateCategory: data.templateCategory,
        voiceType: data.voiceType,
      },
      process.env.OPENAI_API_KEY
    );

    const storySafety = await moderateWithAI(story.fullStory, process.env.OPENAI_API_KEY);
    const finalStory = storySafety.sanitizedContent || story.fullStory;

    const animation = await buildAnimationPackage(
      { ...story, fullStory: finalStory },
      {
        voiceType: data.voiceType,
        language: data.language,
        apiKey: process.env.OPENAI_API_KEY,
        parentPrompt: data.prompt || data.templateCategory || story.title,
      }
    );

    const duration = animation.totalDuration;

    if (user.isDemo) {
      const demoUser = getDemoUser(user.clerkId);
      if (!demoUser) {
        return NextResponse.json({ message: "Demo kullanıcı bulunamadı." }, { status: 500 });
      }

      const saved = saveDemoStory(demoUser, {
        title: story.title,
        prompt: data.prompt || data.templateCategory || "",
        fullStory: finalStory,
        educationalGoal: story.educationalObjective,
        moralLesson: story.moralOfTheStory,
        language: data.language,
        voiceType: data.voiceType,
        scenes: animation.scenes,
        characterProfiles: animation.characterProfiles,
        safetyScore: storySafety.score,
        safetyFlags: storySafety.flags,
        duration,
      });

      await incrementStoryCount(user);

      return NextResponse.json({
        storyId: saved.id,
        title: saved.title,
        status: saved.status,
        safetyScore: saved.safetyScore,
        demo: true,
      });
    }

    const savedStory = await prisma.story.create({
      data: {
        userId: user.id,
        title: story.title,
        prompt: data.prompt || data.templateCategory || "",
        fullStory: finalStory,
        educationalGoal: story.educationalObjective,
        moralLesson: story.moralOfTheStory,
        readingDifficulty: story.readingDifficulty,
        estimatedAge: story.estimatedAge,
        language: data.language as Language,
        templateCategory: data.templateCategory,
        learningGoals: data.learningGoals || [],
        storyLength: data.storyLength,
        voiceType: data.voiceType as VoiceType,
        status: "READY",
        scenes: animation.scenes as object,
        characterProfiles: animation.characterProfiles as object,
        safetyScore: storySafety.score,
        safetyFlags: storySafety.flags,
        duration,
      },
    });

    await incrementStoryCount(user);

    await prisma.userAnalytics.upsert({
      where: { userId: user.id },
      create: { userId: user.id, storiesCreated: 1 },
      update: { storiesCreated: { increment: 1 } },
    });

    return NextResponse.json({
      storyId: savedStory.id,
      title: savedStory.title,
      status: savedStory.status,
      safetyScore: savedStory.safetyScore,
    });
  } catch (error) {
    console.error("Story generation error:", error);

    if (isDatabaseConnectionError(error)) {
      return NextResponse.json(
        {
          message:
            "Veritabanına bağlanılamıyor. Supabase bağlantınızı kontrol edin veya DEMO_MODE=true ile çalıştırın.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Hikaye oluşturulamadı" },
      { status: 500 }
    );
  }
}
