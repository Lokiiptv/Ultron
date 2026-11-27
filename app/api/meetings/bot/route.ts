import { NextRequest, NextResponse } from "next/server";
import { recallAdapter } from "@/lib/integrations/recall";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const botId = searchParams.get("botId");

    if (botId) {
      const status = await recallAdapter.getBotStatus(botId);
      return NextResponse.json({ bot: status });
    }

    const allBots = await recallAdapter.listAllBots();
    return NextResponse.json({ bots: allBots });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { meetUrl, meetingTitle } = await req.json();

    if (!meetUrl) {
      return NextResponse.json({ error: "meetUrl is required" }, { status: 400 });
    }

    const result = await recallAdapter.sendNoteTaker(meetUrl, meetingTitle);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
