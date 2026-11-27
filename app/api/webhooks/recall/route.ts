import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get("x-recall-signature") || "";
    const body = await req.json();

    // Verify signature if secret provided in env
    const webhookSecret = process.env.RECALL_WEBHOOK_SECRET;
    if (webhookSecret && signature !== webhookSecret) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    console.log("[Recall Webhook Received]", body.event, body.data?.bot_id);

    return NextResponse.json({ received: true, event: body.event || "bot.status_change" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
