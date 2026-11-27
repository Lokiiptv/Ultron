import { NextRequest, NextResponse } from "next/server";
import { elevenlabsAdapter } from "@/lib/integrations/elevenlabs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as Blob | null;

    if (!file) {
      return NextResponse.json({ error: "No audio file provided" }, { status: 400 });
    }

    const result = await elevenlabsAdapter.speechToText(file);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "STT failed" }, { status: 500 });
  }
}
