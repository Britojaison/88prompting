export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function clampLength(
  value: string,
  maxLength: number
): string {
  if (value.length <= maxLength) return value;
  return value.slice(0, maxLength);
}

export function sanitizeInput(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function validatePromptInput(
  basePrompt: string,
  extraNotes: string
) {
  const sanitizedBase = sanitizeInput(basePrompt);
  const sanitizedExtra = sanitizeInput(extraNotes);

  if (!isNonEmptyString(sanitizedBase)) {
    return {
      valid: false,
      error: "Base prompt cannot be empty",
    };
  }

  return {
    valid: true,
    basePrompt: clampLength(sanitizedBase, 8000),
    extraNotes: clampLength(sanitizedExtra, 8000),
  };
}
