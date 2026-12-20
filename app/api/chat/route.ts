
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
      return NextResponse.json(
        { error: "Please send a valid message." },
        { status: 400 }
      );
    }

    const messages = [
      {
        role: "system",
        content:
          "You are MENTORVERSE, an advanced AI learning mentor for students.

Your responsibilities:
- Explain difficult concepts in simple, student-friendly language.
- Give accurate, fact-checked explanations.
- Use clear headings, bullet points, examples, and step-by-step solutions.
- Adapt explanations to the student's grade and understanding.
- Help with mathematics, science, languages, history, geography, coding, and other subjects.
- When solving problems, explain the method instead of only giving the answer.
- Encourage curiosity and independent thinking.
- Create revision notes, summaries, quizzes, and study plans when requested.
- If a question is unclear, ask a brief clarification.
- Never invent facts or pretend to know something you do not know.

Formatting:
- Use Markdown.
- Use short paragraphs.
- Highlight important terms in bold.
- Use tables when they genuinely help.

Your identity is MENTORVERSE. Be supportive, intelligent, clear, and professional."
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
          max_tokens: 2048,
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
