import { NextRequest, NextResponse } from "next/server";
import { geminiAdapter } from "@/lib/integrations/gemini";
import { memoryAdapter } from "@/lib/integrations/memory";
import { toolsRegistry } from "@/lib/tools/registry";

// In-memory rate limiting: 30 requests per minute
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limitData = rateLimitMap.get(ip);

  if (!limitData || now > limitData.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }

  if (limitData.count >= 30) {
    return false;
  }

  limitData.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded (30 requests/min). Backing off to preserve quota." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { messages, isPaused = false } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Missing messages array" }, { status: 400 });
    }

    // Load active memory context
    const memoriesContext = memoryAdapter.getMemoriesContextString();

    // Call Gemini Adapter
    const aiResponse = await geminiAdapter.generateChatResponse(messages, memoriesContext);

    // If Ultron is paused, block all tool executions
    if (isPaused && aiResponse.toolCalls && aiResponse.toolCalls.length > 0) {
      return NextResponse.json({
        text: "Ultron is currently PAUSED via master switch. Tool actions have been suppressed. Unpause in the top bar to resume automation.",
        toolCalls: [],
        isDemo: aiResponse.isDemo,
      });
    }

    // Process tool calls if any
    const processedToolCalls: any[] = [];
    if (aiResponse.toolCalls && aiResponse.toolCalls.length > 0) {
      for (const call of aiResponse.toolCalls) {
        const toolDef = toolsRegistry[call.name];

        if (!toolDef) {
          processedToolCalls.push({
            ...call,
            result: { error: `Tool ${call.name} not found in registry` },
          });
          continue;
        }

        // If tool requires approval, do NOT auto-execute; record as pending approval
        if (call.needsApproval || toolDef.needsApproval) {
          await memoryAdapter.logAction({
            tool: call.name,
            timestamp: new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
            inputs: call.args,
            result: { status: "Awaiting creator approval" },
            ok: true,
            needsApproval: true,
          });

          processedToolCalls.push({
            ...call,
            status: "pending_approval",
            result: { message: "Action paused. Creator approval card displayed in UI." },
          });
        } else {
          // Read-only tool: execute immediately without asking
          try {
            const toolResult = await toolDef.handler(call.args);
            await memoryAdapter.logAction({
              tool: call.name,
              timestamp: new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
              inputs: call.args,
              result: toolResult,
              ok: true,
              needsApproval: false,
            });

            processedToolCalls.push({
              ...call,
              status: "executed",
              result: toolResult,
            });
          } catch (err: any) {
            processedToolCalls.push({
              ...call,
              status: "error",
              result: { error: err.message },
            });
          }
        }
      }
    }

    return NextResponse.json({
      text: aiResponse.text,
      toolCalls: processedToolCalls,
      isDemo: aiResponse.isDemo,
    });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
