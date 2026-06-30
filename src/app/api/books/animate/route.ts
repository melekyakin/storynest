import { NextResponse } from "next/server";
import { z } from "zod";
import { getOrCreateUser, checkStoryLimit, incrementStoryCount } from "@/lib/auth";
import { extractBookText, convertBookToStory } from "@/lib/ai/book-processor";
import { moderateWithAI } from "@/lib/ai/safety";
import { buildAnimationPackage } from "@/lib/ai/animation-builder";
import { getDemoUser, saveDemoStory } from "@/lib/demo-store";
import { isDatabaseConnectionError } from "@/lib/db-utils";
import { prisma } from "@/lib/prisma";
import type { Language, VoiceType } from "@prisma/client";

export const maxDuration = 300;

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser();
    if (!user) {
      return NextResponse.json({ message: "Oturum açmanız gerekiyor." }, { status: 401 });
    }

    const limit = await checkStoryLimit(user);
    if (!limit.allowed) {
      return NextResponse.json(
        { message: "Günlük hikaye limitine ulaştınız." },
        { status: 429 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          message:
            "Kitap animasyonu için OPENAI_API_KEY gereklidir. .env dosyanıza ekleyin.",
        },
        { status: 400 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ message: "Lütfen bir dosya yükleyin." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { message: "Dosya boyutu 10MB'dan küçük olmalıdır." },
        { status: 400 }
      );
    }

    const parsed = z
      .object({
        childAge: z.coerce.number().min(2).max(10).default(5),
        childName: z.string().optional(),
        language: z.string().default("TURKISH"),
        voiceType: z.string().default("FEMALE"),
        storyLength: z.coerce.number().min(2).max(10).default(4),
        bookTitle: z.string().optional(),
      })
      .safeParse({
        childAge: formData.get("childAge"),
        childName: formData.get("childName") || undefined,
        language: formData.get("language"),
        voiceType: formData.get("voiceType"),
        storyLength: formData.get("storyLength"),
        bookTitle: formData.get("bookTitle") || undefined,
      });

    if (!parsed.success) {
      return NextResponse.json({ message: "Geçersiz form verisi" }, { status: 400 });
    }

    const data = parsed.data;
    const buffer = Buffer.from(await file.arrayBuffer());
    const bookText = await extractBookText(buffer, file.type, file.name);

    if (bookText.length < 50) {
      return NextResponse.json(
        { message: "Kitaptan yeterli metin okunamadı. Başka bir dosya deneyin." },
        { status: 400 }
      );
    }

    const textSafety = await moderateWithAI(
      bookText.slice(0, 3000),
      process.env.OPENAI_API_KEY
    );
    if (!textSafety.isSafe && textSafety.score < 50) {
      return NextResponse.json(
        { message: "Kitap içeriği çocuklar için uygun değil." },
        { status: 400 }
      );
    }

    const story = await convertBookToStory(
      bookText,
      {
        childAge: data.childAge,
        language: data.language,
        storyLength: data.storyLength,
        childName: data.childName,
        bookTitle: data.bookTitle || file.name.replace(/\.[^.]+$/, ""),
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
        parentPrompt: `Kitap: ${data.bookTitle || file.name}`,
      }
    );

    const duration = animation.totalDuration;
    const prompt = `Kitap: ${data.bookTitle || file.name}`;

    if (user.isDemo) {
      const demoUser = getDemoUser(user.clerkId);
      if (!demoUser) {
        return NextResponse.json({ message: "Demo kullanıcı bulunamadı." }, { status: 500 });
      }

      const saved = saveDemoStory(demoUser, {
        title: story.title,
        prompt,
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
        demo: true,
      });
    }

    const savedStory = await prisma.story.create({
      data: {
        userId: user.id,
        title: story.title,
        prompt,
        fullStory: finalStory,
        educationalGoal: story.educationalObjective,
        moralLesson: story.moralOfTheStory,
        readingDifficulty: story.readingDifficulty,
        estimatedAge: story.estimatedAge,
        language: data.language as Language,
        learningGoals: [],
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

    return NextResponse.json({
      storyId: savedStory.id,
      title: savedStory.title,
      status: savedStory.status,
    });
  } catch (error) {
    console.error("Book animation error:", error);

    if (isDatabaseConnectionError(error)) {
      return NextResponse.json(
        { message: "Veritabanına bağlanılamıyor." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Kitap animasyonu oluşturulamadı" },
      { status: 500 }
    );
  }
}
