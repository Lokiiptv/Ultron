import { NextRequest, NextResponse } from "next/server";
import { memoryAdapter } from "@/lib/integrations/memory";

export async function GET() {
  try {
    const approvals = await memoryAdapter.getApprovals();
    return NextResponse.json(approvals);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { id, decision, editedPayload } = await req.json();

    if (!id || !decision) {
      return NextResponse.json({ error: "id and decision (approved/rejected/edited) are required" }, { status: 400 });
    }

    const result = await memoryAdapter.decideApproval(id, decision, editedPayload);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
