import { NextRequest, NextResponse } from "next/server";
import { elevenlabsAdapter } from "@/lib/integrations/elevenlabs";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text string is required" }, { status: 400 });
    }

    const { stream, isDemo } = await elevenlabsAdapter.textToSpeechStream(text);

    if (stream && !isDemo) {
      return new NextResponse(stream as any, {
        headers: {
          "Content-Type": "audio/mpeg",
          "Transfer-Encoding": "chunked",
          "X-Ultron-Mode": "LIVE",
        },
      });
    }

    // In Demo mode, inform client to use browser Web Speech API SpeechSynthesis or simulated waveform
    return NextResponse.json({
      demo: true,
      text,
      message: "ElevenLabs API key not set. Using browser Web Speech Synthesis.",
    });
  } catch (error: any) {
    console.error("TTS Route error:", error);
    return NextResponse.json({ error: error.message || "TTS generation failed" }, { status: 500 });
  }
}
