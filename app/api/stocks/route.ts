import { NextRequest, NextResponse } from "next/server";
import { marketAdapter } from "@/lib/integrations/market";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const ticker = searchParams.get("ticker");

    if (ticker) {
      const snapshot = await marketAdapter.getSnapshot(ticker);
      return NextResponse.json(snapshot);
    }

    const quotes = await marketAdapter.getQuotes();
    return NextResponse.json(quotes);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { ticker } = await req.json();

    if (!ticker) {
      return NextResponse.json({ error: "ticker symbol is required" }, { status: 400 });
    }

    const analysis = await marketAdapter.analyseStock(ticker);
    return NextResponse.json(analysis);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
