import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { prospect, product, pain, goal, tone } = await req.json();

    if (!prospect || !product) {
      return NextResponse.json({ error: "Prospect and product are required." }, { status: 400 });
    }

    const prompt = `You are an expert cold email copywriter. Write personalized, compelling cold emails based on:

PROSPECT: ${prospect}
YOUR PRODUCT / SERVICE: ${product}
THEIR PAIN POINT: ${pain || "Not specified"}
CAMPAIGN GOAL: ${goal || "Book a demo / start a conversation"}
TONE: ${tone || "Professional and warm"}

Write 3 distinct cold email variants:

## ✉️ Email 1 — The Curiosity Hook
Opens with a pattern interrupt or surprising statistic. Quickly connects the product to their specific pain.

## ✉️ Email 2 — The Shared Values Approach
Opens by finding a genuine common ground (mutual connection, similar values, relevant content they've shared). Feels like a warm introduction.

## ✉️ Email 3 — The Brutal Honesty Approach
Opens with a direct, slightly contrarian take on their challenge. Shows you understand them deeply and aren't here to waste their time.

For each email include:
- **Subject line** (specific, personalized, intriguing — not clickbait)
- **Opening line** (the hook)
- **Email body** (3-4 short paragraphs, punchy)
- **CTA** (clear, low-commitment)
- **Sign-off** (natural, not "Best regards")

Rules: No "I hope this email finds you well." No "I wanted to reach out." No generic value props. Make it feel written for this specific person. Keep emails under 150 words total.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 900,
      temperature: 0.85,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate cold emails." }, { status: 500 });
  }
}
