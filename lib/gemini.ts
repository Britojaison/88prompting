import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing GEMINI_API_KEY in environment variables");
}

const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function generateEnhancedPrompt(
  fullPrompt: string
): Promise<string> {
  const result = await model.generateContent(fullPrompt);
  const response = result.response;
  return response.text();
}
