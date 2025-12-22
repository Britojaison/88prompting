export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiError = {
  success: false;
  error: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export type EnhancePromptApiRequest = {
  mediaType: string;
  options: string;
  basePrompt: string;
  extraNotes: string;
};

export type EnhancePromptApiResponse = {
  enhancedPrompt: string;
};
