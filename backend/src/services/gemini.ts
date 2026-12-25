import { GoogleGenAI } from '@google/genai';

let genAI: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    throw new Error('GEMINI_API_KEY is not defined in the environment. Please configure it in your .env file to enable AI functionality.');
  }
  if (!genAI) {
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
}

/**
 * Generates structured JSON output from Gemini 2.5 Flash
 */
export async function generateGeminiJson<T>(prompt: string): Promise<T> {
  const client = getGeminiClient();

  const systemPrompt = `You are the core AI intelligence engine for Antara Global, an advanced startup and business accelerator platform.
Analyze the provided query and inputs, and output a valid JSON response matching the expected structure.
Do not include any markdown formatting, backticks, or explanation outside the JSON object. Just return the raw JSON string.`;

  const response = await client.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `${systemPrompt}\n\n${prompt}`,
    config: {
      responseMimeType: 'application/json',
    },
  });

  const text = (response.text ?? '').trim();

  if (!text) {
    throw new Error('Empty response from Gemini API');
  }

  const parsed = JSON.parse(text) as T;
  return parsed;
}

/**
 * Generates general text output from Gemini 2.5 Flash
 */
export async function generateGeminiText(prompt: string): Promise<string> {
  const client = getGeminiClient();

  const response = await client.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('Empty response from Gemini API');
  }
  return text;
}
