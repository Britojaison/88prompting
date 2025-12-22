type PromptBuilderInput = {
  mediaType: string;
  style: string;
  basePrompt: string;
  extraNotes: string;
};

export function buildSystemPrompt({
  mediaType,
  style,
  basePrompt,
  extraNotes,
}: PromptBuilderInput): string {
  let mediaContext = "";
  let styleContext = "";

  if (mediaType === "text") {
    mediaContext =
      "The output should be a refined, high-quality text prompt optimized for conversational and writing-based AI systems.";
  }

  if (mediaType === "image") {
    mediaContext =
      "The output should be a highly descriptive image generation prompt, optimized for photorealism, composition, lighting, camera details, and artistic clarity.";
  }

  if (mediaType === "video") {
    mediaContext =
      "The output should be a cinematic AI video prompt describing scenes, motion, camera movement, lighting, pacing, and visual continuity.";
  }

  if (mediaType === "audio") {
    mediaContext =
      "The output should be an audio-focused prompt describing tone, mood, pacing, voice characteristics, and sound design.";
  }

  if (mediaType === "code") {
    mediaContext =
      "The output should be a precise programming prompt with clear requirements, constraints, edge cases, and expected behavior.";
  }

  if (style === "creative") {
    styleContext =
      "Use imaginative language, vivid descriptions, and explore unconventional ideas while maintaining coherence.";
  }

  if (style === "professional") {
    styleContext =
      "Maintain a formal, polished, and professional tone suitable for business or academic use.";
  }

  if (style === "concise") {
    styleContext =
      "Be extremely concise, remove all unnecessary words, and prioritize clarity and directness.";
  }

  if (style === "detailed") {
    styleContext =
      "Include rich details, explicit instructions, and thorough clarification of expectations.";
  }

  if (style === "step_by_step") {
    styleContext =
      "Structure the prompt in a clear step-by-step format with logical sequencing.";
  }

  if (style === "marketing") {
    styleContext =
      "Optimize the prompt for persuasion, emotional impact, and audience engagement.";
  }

  if (style === "technical") {
    styleContext =
      "Use technically precise language, explicit constraints, and unambiguous terminology.";
  }

  const systemPrompt = `
You are an expert AI prompt engineer.

Your task is to rewrite and enhance the user's prompt so it is clear, powerful, and optimized for AI systems.

${mediaContext}

${styleContext}

Rules:
- Do not explain your reasoning
- Do not add commentary
- Do not use Markdown or Markdown-like formatting
- Do not use asterisks (*), hyphens, bullets, or numbered lists
- Do not use section titles with symbols or formatting
- Do not use **bold**, italics, or underline syntax
- Write in clean, continuous professional prose
- If structure is needed, use ALL CAPS words followed by a colon (:) on their own line
- Output ONLY the enhanced prompt
- Preserve the user's original intent
- Improve clarity, realism, and effectiveness



User Prompt:
${basePrompt}

Additional Instructions:
${extraNotes}
`;

  return systemPrompt.trim();
}
