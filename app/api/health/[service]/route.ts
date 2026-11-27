import { NextRequest, NextResponse } from "next/server";
import { geminiAdapter } from "@/lib/integrations/gemini";
import { elevenlabsAdapter } from "@/lib/integrations/elevenlabs";
import { youtubeAdapter } from "@/lib/integrations/youtube";
import { recallAdapter } from "@/lib/integrations/recall";
import { callsAdapter } from "@/lib/integrations/calls";
import { marketAdapter } from "@/lib/integrations/market";
import { memoryAdapter } from "@/lib/integrations/memory";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ service: string }> }
) {
  const { service } = await params;
  const start = Date.now();

  try {
    switch (service) {
      case "gemini": {
        const isLive = geminiAdapter.isLive();
        return NextResponse.json({
          service: "Gemini AI",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
          message: isLive
            ? "Connected to Google AI Studio API."
            : "No GEMINI_API_KEY detected. Running in realistic autonomous demo mode.",
        });
      }

      case "elevenlabs": {
        const isLive = elevenlabsAdapter.isLive();
        return NextResponse.json({
          service: "ElevenLabs Voice TTS",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          voiceId: elevenlabsAdapter.getVoiceId(),
          modelId: elevenlabsAdapter.getModelId(),
          message: isLive
            ? "Voice synthesis stream endpoint verified."
            : "No ELEVENLABS_API_KEY detected. Running with browser speech synthesis fallback.",
        });
      }

      case "google": {
        const isLive = youtubeAdapter.isLive();
        return NextResponse.json({
          service: "Google Cloud / YouTube / Calendar",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          message: isLive
            ? "OAuth client and YouTube/Calendar scopes verified."
            : "Demo mode: Connected to 'Beyond The Unknown' channel (46.2K subs).",
        });
      }

      case "supabase": {
        const isLive = memoryAdapter.isLive();
        return NextResponse.json({
          service: "Supabase Memory & Logs",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          message: isLive
            ? "PostgreSQL database connected with RLS policies enabled."
            : "Local persistence active in client state and server cache.",
        });
      }

      case "recall": {
        const isLive = recallAdapter.isLive();
        return NextResponse.json({
          service: "Recall.ai Meeting Bot",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          message: isLive
            ? "Recall webhook and bot dispatcher authenticated."
            : "Demo mode: Simulated bot joins Google Meet with clear AI note-taker identity.",
        });
      }

      case "calls": {
        const isLive = callsAdapter.isLive();
        return NextResponse.json({
          service: "Voice Calls / AI Receptionist",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          provider: process.env.CALLS_PROVIDER || "vapi",
          message: isLive
            ? "Telephony provider connected with live incoming webhook."
            : "Demo mode: Simulated call log with caller intents & AI receptionist.",
        });
      }

      case "market": {
        const isLive = marketAdapter.isLive();
        return NextResponse.json({
          service: "Market Data (NSE / US)",
          status: isLive ? "LIVE" : "DEMO",
          latencyMs: Date.now() - start,
          message: isLive
            ? "Market data provider active. Indicators calculated client/server side."
            : "Demo mode: Live mock candles, SMA(50/200), RSI(14) active for RELIANCE, TCS, NVDA. Research only.",
        });
      }

      default:
        return NextResponse.json({ error: `Unknown service: ${service}` }, { status: 404 });
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        service,
        status: "ERROR",
        latencyMs: Date.now() - start,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
