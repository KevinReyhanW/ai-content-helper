import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// create client lazily to make it easier to guard missing API key and to avoid
// creating an unconfigured client that might cause hangs.
let client: OpenAI | null = null;
if (process.env.OPENAI_API_KEY) {
  client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function POST(req: NextRequest) {
  try {
    const { text, mode } = await req.json();

    if (!client) {
      console.error("OpenAI API key not configured.");
      return NextResponse.json({ error: "OpenAI API key not configured." }, { status: 500 });
    }

    const prompt =
      mode === "summarize"
        ? `Summarize this text in a concise and clear paragraph:\n\n${text}`
        : `Write a short paragraph expanding on this idea:\n\n${text}`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    const output = completion?.choices?.[0]?.message?.content ?? null;
    if (!output) {
      return NextResponse.json({ error: "No content returned from OpenAI." }, { status: 502 });
    }
    return NextResponse.json({ result: output });
  } catch (err: any) {
    console.error(err);
    // Return the actual error message to help with local debugging.
    const message = err?.message || String(err) || "Something went wrong.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
