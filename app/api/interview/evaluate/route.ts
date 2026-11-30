import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const body = await request.json();

    const { role, difficulty, question, answer } = body;

    if (!role || !difficulty || !question || !answer) {
      return NextResponse.json(
        {
          error:
            "Role, difficulty, question, and answer are required.",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are an expert interview evaluator.

Evaluate the candidate's answer for a ${role} interview at ${difficulty} difficulty.

Interview Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer based on:

1. Relevance
2. Clarity
3. Technical accuracy
4. Content quality
5. Confidence
6. Structure

Return ONLY valid JSON in exactly this format:

{
  "score": 0,
  "clarity": 0,
  "correctness": 0,
  "confidence": 0,
  "relevance": 0,
  "structure": 0,
  "strengths": [
    "strength 1",
    "strength 2"
  ],
  "weaknesses": [
    "weakness 1",
    "weakness 2"
  ],
  "suggestions": [
    "suggestion 1",
    "suggestion 2"
  ],
  "improvedAnswer": "A concise example of a stronger answer."
}

Rules:
- All scores must be numbers from 0 to 10.
- "score" is the overall score out of 10.
- Be fair and constructive.
- Evaluate only the answer provided.
- Do not invent information about the candidate.
- Return JSON only.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const text = response.text?.trim() || "";

    const cleanedText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const evaluation = JSON.parse(cleanedText);

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error("Gemini Evaluation Error:", error);

    return NextResponse.json(
      {
        error: "Failed to evaluate the answer.",
      },
      {
        status: 500,
      }
    );
  }
}