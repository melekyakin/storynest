import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getDemoStory } from "@/lib/demo-store";
import { isDatabaseConnectionError } from "@/lib/db-utils";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (id.startsWith("demo_story_")) {
      const story = getDemoStory(id, userId);
      if (!story) {
        return NextResponse.json({ message: "Story not found" }, { status: 404 });
      }
      return NextResponse.json({
        id: story.id,
        title: story.title,
        fullStory: story.fullStory,
        educationalGoal: story.educationalGoal,
        moralLesson: story.moralLesson,
        language: story.language,
        voiceType: story.voiceType,
        scenes: story.scenes,
        characterProfiles: story.characterProfiles,
        safetyScore: story.safetyScore,
        status: story.status,
        duration: story.duration,
      });
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const story = await prisma.story.findFirst({
      where: { id, userId: user.id },
    });

    if (!story) {
      return NextResponse.json({ message: "Story not found" }, { status: 404 });
    }

    await prisma.story.update({
      where: { id },
      data: { watchCount: { increment: 1 } },
    });

    return NextResponse.json({
      id: story.id,
      title: story.title,
      fullStory: story.fullStory,
      educationalGoal: story.educationalGoal,
      moralLesson: story.moralLesson,
      language: story.language,
      voiceType: story.voiceType,
      scenes: story.scenes,
      characterProfiles: story.characterProfiles,
      safetyScore: story.safetyScore,
      status: story.status,
      duration: story.duration,
    });
  } catch (error) {
    console.error("Fetch story error:", error);

    if (isDatabaseConnectionError(error)) {
      return NextResponse.json({ message: "Database unavailable" }, { status: 503 });
    }

    return NextResponse.json({ message: "Failed to fetch story" }, { status: 500 });
  }
}
