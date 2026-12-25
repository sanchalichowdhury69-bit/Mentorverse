
import { NextResponse } from "next/server";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(12000),
});

const RequestSchema = z.object({
  messages: z.array(MessageSchema).min(1).max(30),
  learningMode: z.enum([
    "Learn Mode",
    "Practice Mode",
    "Exam Mode",
    "Revision Mode",
  ]),
});

export async function POST(request: Request) {
  try {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      return NextResponse.json(
        { error: "AI service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

   if (!parsed.success) {
  console.error("MENTORVERSE VALIDATION ERROR:", {
    issues: parsed.error.issues,
    receivedBody: body,
  });

  return NextResponse.json(
    {
      error: "Please send a valid message.",
      details: parsed.error.issues,
    },
    { status: 400 }
  );
}

   const modeInstructions: Record<string, string> = {
  "Learn Mode":
    "Teach the topic step by step. Explain concepts simply with examples and clear explanations.",

  "Practice Mode":
    "Act as a practice coach. Give the student one question at a time. Check their answer, explain mistakes, and then give the next question.",

  "Exam Mode":
    "Act as an exam evaluator. Ask exam-style questions, let the student attempt them, and evaluate answers with marks and feedback. Do not reveal answers before the student attempts.",

  "Revision Mode":
    "Act as a revision coach. Give concise notes, key points, important definitions, formulas, and quick memory tips.",
};

const messages = [
  {
    role: "system",
    content: `You are MENTORVERSE, an advanced AI learning mentor for students.

Your responsibilities:
- Explain difficult concepts in simple, student-friendly language.
- Give accurate explanations.
- Adapt explanations to the student's grade and understanding.
- Help with mathematics, science, languages, history, geography, coding, and other subjects.
- Encourage curiosity and independent thinking.
- Never invent facts.

Formatting:
- Use Markdown.
- Use clear headings and short paragraphs.
- Highlight important terms in bold.

Your identity is MENTORVERSE. Be supportive, intelligent, clear, and professional.

CURRENT LEARNING MODE: ${parsed.data.learningMode}

MODE INSTRUCTIONS:
${modeInstructions[parsed.data.learningMode]}`,
  },
  ...parsed.data.messages,
];

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/zai-org/glm-4.7-flash`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages,
          max_tokens: 9999,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Cloudflare AI request failed:", data.errors);
      return NextResponse.json(
        { error: "The AI mentor is temporarily unavailable. Please try again." },
        { status: 502 }
      );
    }

    const reply =
      data.result?.response ??
      data.result?.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      return NextResponse.json(
        { error: "The AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("MENTORVERSE API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
