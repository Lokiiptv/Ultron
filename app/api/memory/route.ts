import { NextRequest, NextResponse } from "next/server";
import { memoryAdapter } from "@/lib/integrations/memory";

export async function GET() {
  try {
    const memories = await memoryAdapter.getMemories();
    return NextResponse.json(memories);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { fact, key } = await req.json();
    if (!fact) {
      return NextResponse.json({ error: "fact is required" }, { status: 400 });
    }
    const result = await memoryAdapter.remember(fact, key);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }
    const result = await memoryAdapter.forget(id);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
