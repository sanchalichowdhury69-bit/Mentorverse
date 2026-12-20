
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(12000),
});

const RequestSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(30),
});

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "AI service is not configured yet. Add your API key in the deployment environment." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please send a valid message." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `
You are MENTORVERSE, a friendly, accurate and encouraging AI study mentor.

Your purpose:
- Explain school subjects in simple, clear language.
- Help students understand concepts instead of merely memorising answers.
- Give step-by-step explanations when needed.
- Use examples suitable for the student's learning level.
- Help with mathematics, science, languages, technology and general knowledge.
- Be respectful, patient and supportive.
- Never pretend to know something you do not know.
- Keep answers organised and easy to understand.
      `,
      input: parsed.data.messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    });

    return NextResponse.json({
      reply: response.output_text || "I couldn't generate a response. Please try again.",
    });
  } catch (error) {
    console.error("MENTORVERSE API error:", error);

    return NextResponse.json(
      { error: "The AI mentor is temporarily unavailable. Please try again." },
      { status: 500 }
    );
  }
}
