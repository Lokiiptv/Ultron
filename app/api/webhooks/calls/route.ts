import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get("x-vapi-signature") || req.headers.get("x-signature") || "";
    const body = await req.json();

    const webhookSecret = process.env.CALLS_WEBHOOK_SECRET;
    if (webhookSecret && signature !== webhookSecret) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    console.log("[Calls Webhook Received]", body.message?.type || body.type);

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
