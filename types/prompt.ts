export type MediaType =
  | "text"
  | "image"
  | "video"
  | "audio"
  | "code";

export type EnhancementStyle =
  | "default"
  | "creative"
  | "professional"
  | "concise"
  | "detailed"
  | "step_by_step"
  | "marketing"
  | "technical";

export type PromptEnhancementRequest = {
  mediaType: MediaType;
  style: EnhancementStyle;
  basePrompt: string;
  extraNotes: string;
};

export type PromptEnhancementResponse = {
  enhancedPrompt: string;
};
