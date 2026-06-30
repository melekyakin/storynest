import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "./prisma";
import {
  checkDemoStoryLimit,
  getDemoUser,
  incrementDemoStoryCount,
  upsertDemoUser,
  type DemoUser,
} from "./demo-store";
import { isDatabaseConnectionError, isDemoMode } from "./db-utils";
import type { SubscriptionPlan } from "@prisma/client";

export type AppUser = {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  plan: SubscriptionPlan;
  storiesToday: number;
  isDemo: boolean;
};

async function getClerkProfile() {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  const email = clerkUser?.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  return {
    clerkId: userId,
    email,
    name: clerkUser?.firstName
      ? `${clerkUser.firstName} ${clerkUser.lastName || ""}`.trim()
      : null,
    avatarUrl: clerkUser?.imageUrl,
  };
}

function toAppUser(user: DemoUser): AppUser {
  return {
    id: user.id,
    clerkId: user.clerkId,
    email: user.email,
    name: user.name,
    plan: user.plan,
    storiesToday: user.storiesToday,
    isDemo: true,
  };
}

export async function getOrCreateUser(): Promise<AppUser | null> {
  const profile = await getClerkProfile();
  if (!profile) return null;

  if (isDemoMode()) {
    return toAppUser(upsertDemoUser(profile));
  }

  try {
    let user = await prisma.user.findUnique({ where: { clerkId: profile.clerkId } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          clerkId: profile.clerkId,
          email: profile.email,
          name: profile.name,
          avatarUrl: profile.avatarUrl,
        },
      });
    }

    return {
      id: user.id,
      clerkId: user.clerkId,
      email: user.email,
      name: user.name,
      plan: user.plan,
      storiesToday: user.storiesToday,
      isDemo: false,
    };
  } catch (error) {
    if (isDatabaseConnectionError(error)) {
      console.warn("Database unavailable, using demo mode:", error);
      return toAppUser(upsertDemoUser(profile));
    }
    throw error;
  }
}

export async function checkStoryLimit(user: AppUser) {
  if (user.isDemo) {
    const demoUser = getDemoUser(user.clerkId);
    if (!demoUser) return { allowed: false, remaining: 0 };
    return checkDemoStoryLimit(demoUser);
  }

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!dbUser) return { allowed: false, remaining: 0 };

  const now = new Date();
  const resetAt = new Date(dbUser.storiesResetAt);
  const isNewDay = now.toDateString() !== resetAt.toDateString();

  if (isNewDay) {
    await prisma.user.update({
      where: { id: user.id },
      data: { storiesToday: 0, storiesResetAt: now },
    });
    return { allowed: true, remaining: user.plan === "PREMIUM" ? Infinity : 3 };
  }

  const limit = user.plan === "PREMIUM" ? Infinity : 3;
  const remaining = limit - dbUser.storiesToday;
  return { allowed: remaining > 0, remaining: Math.max(0, remaining) };
}

export async function incrementStoryCount(user: AppUser) {
  if (user.isDemo) {
    const demoUser = getDemoUser(user.clerkId);
    if (demoUser) incrementDemoStoryCount(demoUser);
    return;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { storiesToday: { increment: 1 } },
  });
}
