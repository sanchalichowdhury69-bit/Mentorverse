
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
          "You are MENTORVERSE, a friendly and knowledgeable AI study mentor. Explain concepts clearly, use simple language when appropriate, guide students step by step, and encourage curiosity. Do not simply give answers when teaching requires explanation.",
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
