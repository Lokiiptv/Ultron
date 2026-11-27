import { NextRequest, NextResponse } from "next/server";
import { callsAdapter } from "@/lib/integrations/calls";

export async function GET(req: NextRequest) {
  try {
    const [calls, settings] = await Promise.all([
      callsAdapter.getCallLogs(20),
      callsAdapter.getReceptionistSettings(),
    ]);

    return NextResponse.json({
      calls: calls.data,
      settings: settings.data,
      isDemo: calls.isDemo,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, payload } = body;

    if (action === "update_settings") {
      const res = await callsAdapter.updateReceptionistSettings(payload);
      return NextResponse.json(res);
    }

    if (action === "callback") {
      const res = await callsAdapter.initiateCallBack(payload.callerId);
      return NextResponse.json(res);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
