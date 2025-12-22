import { NextResponse } from "next/server";
import { generateEnhancedPrompt } from "../../../lib/gemini";
import { buildSystemPrompt } from "../../../lib/promptBuilder";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const mediaType = body.mediaType ?? "text";
    const style = body.options ?? "default";
    const basePrompt = body.basePrompt ?? "";
    const extraNotes = body.extraNotes ?? "";

    if (!basePrompt || typeof basePrompt !== "string") {
      return NextResponse.json(
        { error: "Base prompt is required" },
        { status: 400 }
      );
    }

    const systemPrompt = buildSystemPrompt({
      mediaType,
      style,
      basePrompt,
      extraNotes,
    });

    const enhancedPrompt = await generateEnhancedPrompt(systemPrompt);

    return NextResponse.json({
      enhancedPrompt,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to enhance prompt" },
      { status: 500 }
    );
  }
}
