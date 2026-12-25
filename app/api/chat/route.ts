
import { NextResponse } from "next/server";
import { z } from "zod";

const RequestSchema = z.object({
  prompt: z.string().trim().min(1, "Please enter an image description.").max(2048),
});

export async function POST(request: Request) {
  try {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      return NextResponse.json(
        { error: "Cloudflare credentials are not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid image description." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: parsed.data.prompt,
          steps: 4,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success || !data.result?.image) {
      console.error("Cloudflare Image Generation Error:", data.errors);

      return NextResponse.json(
        { error: "Image generation failed. Please try again." },
        { status: response.status || 500 }
      );
    }

    const image = `data:image/jpeg;base64,${data.result.image}`;

    return NextResponse.json({
      success: true,
      image,
    });
  } catch (error) {
    console.error("Image Generation Error:", error);

    return NextResponse.json(
      { error: "Something went wrong while generating your image." },
      { status: 500 }
    );
  }
}
