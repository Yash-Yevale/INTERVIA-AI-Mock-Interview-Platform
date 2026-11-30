import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { role, difficulty } = body;

    if (!role || !difficulty) {
      return NextResponse.json(
        {
          error: "Role and difficulty are required.",
        },
        {
          status: 400,
        }
      );
    }

    const prompt = `
You are an AI interviewer.

Conduct a professional mock interview.

Role: ${role}
Difficulty: ${difficulty}

Generate ONE interview question for this candidate.

Rules:
- The question must be relevant to the selected role.
- The question must match the selected difficulty.
- Do not provide the answer.
- Do not provide explanations.
- Return only the interview question.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return NextResponse.json({
      question: response.text,
    });
  } catch (error) {
    console.error("Gemini API Error:", error);

    return NextResponse.json(
      {
        error: "Failed to generate interview question.",
      },
      {
        status: 500,
      }
    );
  }
}