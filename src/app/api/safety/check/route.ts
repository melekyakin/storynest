import { NextResponse } from "next/server";
import { checkContentSafety, moderateWithAI } from "@/lib/ai/safety";

export async function POST(request: Request) {
  try {
    const { content } = await request.json();
    if (!content || typeof content !== "string") {
      return NextResponse.json({ message: "Content is required" }, { status: 400 });
    }

    const localResult = checkContentSafety(content);
    const result = process.env.OPENAI_API_KEY
      ? await moderateWithAI(content, process.env.OPENAI_API_KEY)
      : localResult;

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ message: "Safety check failed" }, { status: 500 });
  }
}
