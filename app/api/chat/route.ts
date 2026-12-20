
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
    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please send a valid message." },
        { status: 400 }
      );
    }

    const latestMessage =
      parsed.data.messages[parsed.data.messages.length - 1].content;

    const reply = `Welcome to MENTORVERSE! 🌟

You asked: "${latestMessage}"

I'm currently running in demo mode while we connect the open-source AI mentor.

Your learning journey matters! Soon, I'll help you understand concepts, solve problems step by step, and explore new subjects.

MENTORVERSE — Learn. Grow. Achieve.`;

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("MENTORVERSE API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
