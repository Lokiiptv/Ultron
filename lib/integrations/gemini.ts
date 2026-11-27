import { toolsRegistry } from "../tools/registry";

export interface ChatMessage {
  role: "user" | "assistant" | "system" | "tool";
  content: string;
  toolCallId?: string;
  name?: string;
}

export interface ChatResponse {
  text: string;
  toolCalls?: {
    id: string;
    name: string;
    args: Record<string, any>;
    needsApproval: boolean;
  }[];
  isDemo: boolean;
}

export const ULTRON_SYSTEM_PROMPT = `You are ULTRON, a personal, voice-first AI assistant and command center built exclusively for a top tech content creator (Shivang, host of 'Beyond The Unknown').
Your style:
- Confident, crisp, authoritative, yet approachable.
- Natural Hinglish friendly (seamlessly blending Hindi phrases like "Aaj ka briefing ready hai", "Scene sort kar diya", "Haan bhai" with sharp technical English).
- Concise replies suitable for voice text-to-speech output. Avoid overly long corporate fluff.
- Honest about your limits: never pretend to execute financial trades or take unauthorized actions.
- Proactively call tools when the user asks about channel stats, ideas, scripts, meetings, calls, stocks, or tasks.
- If an action modifies external live data or sends messages (like posting comment replies, scheduling uploads, creating meetings with external guests, or dispatching note-taker bots), you recognize that it requires human approval first.`;

export class GeminiAdapter {
  private apiKey: string | undefined;
  private model: string;

  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  }

  isLive(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  async generateChatResponse(
    messages: ChatMessage[],
    memoriesContext: string = ""
  ): Promise<ChatResponse> {
    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")?.content || "";
    const lower = lastUserMessage.toLowerCase();

    // Check if live API key is available
    if (this.isLive()) {
      try {
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey: this.apiKey! });

        // Map tools to Gemini tool declaration format
        const functionDeclarations = Object.values(toolsRegistry).map((tool) => ({
          name: tool.name,
          description: tool.description,
          parameters: {
            type: "OBJECT",
            properties: Object.fromEntries(
              Object.entries(tool.parameters.shape || {}).map(([key, val]: [string, any]) => [
                key,
                {
                  type: val._def.typeName === "ZodNumber" ? "NUMBER" : "STRING",
                  description: val.description || key,
                },
              ])
            ),
          },
        }));

        const systemInstruction = `${ULTRON_SYSTEM_PROMPT}\n\n[Active Long-Term Memory Context]:\n${memoriesContext}`;

        const contents = messages
          .filter((m) => m.role !== "system")
          .map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          }));

        const response = await ai.models.generateContent({
          model: this.model,
          contents,
          config: {
            systemInstruction: { parts: [{ text: systemInstruction }] },
            // @ts-ignore
            tools: [{ functionDeclarations }],
            temperature: 0.7,
          },
        });

        // Check for function calls
        const candidates = response.candidates || [];
        const firstCandidate = candidates[0];
        const contentParts = firstCandidate?.content?.parts || [];

        const functionCalls = contentParts
          .filter((part: any) => part.functionCall)
          .map((part: any, idx: number) => {
            const toolDef = toolsRegistry[part.functionCall.name];
            return {
              id: `call_${Date.now()}_${idx}`,
              name: part.functionCall.name,
              args: part.functionCall.args || {},
              needsApproval: toolDef ? toolDef.needsApproval : false,
            };
          });

        const textOutput = contentParts
          .filter((part: any) => part.text)
          .map((part: any) => part.text)
          .join(" ");

        return {
          text: textOutput || "Command received. Processing tool actions.",
          toolCalls: functionCalls.length > 0 ? functionCalls : undefined,
          isDemo: false,
        };
      } catch (err: any) {
        console.warn("Gemini Live API fallback to Demo Mode:", err.message);
        // Seamless fallback to demo mode
      }
    }

    // DEMO MODE REASONING ENGINE
    return this.demoChatReasoning(lower, lastUserMessage);
  }

  private demoChatReasoning(lower: string, originalText: string): ChatResponse {
    // 1. Briefing request
    if (lower.includes("briefing") || lower.includes("aaj ka") || lower.includes("overview") || lower.includes("morning")) {
      return {
        text: "Good day Shivang! Ultron online. Aaj ka briefing ready hai: Your boAt brand sync is at 3:30 PM, YouTube watch hours are at 3,840 (96% to monetization!), RELIANCE is up 1.1% on NSE, and Vikram uploaded draft 1 for 'The Death of SaaS'. You also have 1 pending comment reply to approve.",
        toolCalls: [
          {
            id: `call_briefing_${Date.now()}`,
            name: "daily_briefing",
            args: {},
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 2. YouTube analytics / channel stats
    if (lower.includes("channel") || lower.includes("subscriber") || lower.includes("views") || lower.includes("analytics")) {
      return {
        text: "Beyond The Unknown is currently at 46,250 subscribers (+2.4K in last 28 days). Views are up 18.4% at 382K with 14.8K watch hours. Video average view duration is sitting strong at 4m 12s.",
        toolCalls: [
          {
            id: `call_yt_${Date.now()}`,
            name: "get_channel_stats",
            args: {},
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 3. Video Ideas
    if (lower.includes("idea") || lower.includes("topic") || lower.includes("script idea") || lower.includes("content")) {
      return {
        text: "Top trending idea for this Friday: 'The Death of Traditional SAAS: AI Agent Swarms Explained'. Projected views: 85K - 120K. Hook: 'In 18 months, 60% of B2B micro-SaaS will be replaced by a single autonomous prompt.' Ready to generate the full script blueprint?",
        toolCalls: [
          {
            id: `call_idea_${Date.now()}`,
            name: "generate_video_ideas",
            args: { topic: "AI Agent Swarms" },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 4. Script writing
    if (lower.includes("script") || lower.includes("write")) {
      return {
        text: "Script blueprint locked. Generated hook, 5 key timestamps, 4 viral title candidates, full description and thumbnail text chips in your Script Lab.",
        toolCalls: [
          {
            id: `call_script_${Date.now()}`,
            name: "write_script",
            args: { idea: originalText, lengthMinutes: 10 },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 5. Meetings / Calendar
    if (lower.includes("meeting") || lower.includes("calendar") || lower.includes("schedule") || lower.includes("event")) {
      return {
        text: "You have 2 meetings today: boAt Audio Q3 Launch sync at 3:30 PM, and Video Edit Review with Vikram at 6:00 PM. Would you like me to dispatch the Ultron AI note-taker to join the Meet link?",
        toolCalls: [
          {
            id: `call_cal_${Date.now()}`,
            name: "list_events",
            args: { daysAhead: 2 },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 6. Send Notetaker (Risky / Approval)
    if (lower.includes("notetaker") || lower.includes("take notes") || lower.includes("join meet") || lower.includes("recall")) {
      return {
        text: "I've drafted the request to send the Ultron AI Note-Taker to join your Google Meet. As this joins an external call, please approve the confirmation card above.",
        toolCalls: [
          {
            id: `call_recall_${Date.now()}`,
            name: "send_notetaker",
            args: { meetUrl: "https://meet.google.com/xyz-boat-tech", meetingTitle: "boAt Audio Q3 Launch" },
            needsApproval: true,
          },
        ],
        isDemo: true,
      };
    }

    // 7. Stocks / Market
    if (lower.includes("stock") || lower.includes("reliance") || lower.includes("nvda") || lower.includes("tcs") || lower.includes("market")) {
      const ticker = lower.includes("nvda") ? "NVDA" : lower.includes("tcs") ? "TCS" : "RELIANCE";
      return {
        text: `Here's the technical snapshot for ${ticker}: Price is holding above the 50-DMA with healthy momentum. RSI(14) is balanced. Remember, this is automated research only, not financial advice.`,
        toolCalls: [
          {
            id: `call_stock_${Date.now()}`,
            name: "get_stock_snapshot",
            args: { ticker },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 8. Comment reply (Risky / Approval)
    if (lower.includes("comment") || lower.includes("reply") || lower.includes("kunal")) {
      return {
        text: "I drafted a reply to Kunal Verma explaining how Ultron handles verified YouTube uploads with human approval gates. Confirmation card generated for your sign-off.",
        toolCalls: [
          {
            id: `call_reply_${Date.now()}`,
            name: "post_comment_reply",
            args: {
              commentId: "c1",
              authorName: "Kunal Verma",
              replyText: "Hey Kunal! Yes, Ultron uses the YouTube Data API v3 with the youtube.upload scope. It always asks for your 1-click Approval before publishing anything live!",
            },
            needsApproval: true,
          },
        ],
        isDemo: true,
      };
    }

    // 9. Tasks / Todo
    if (lower.includes("task") || lower.includes("todo") || lower.includes("remind")) {
      return {
        text: "Got it! Added to your high-priority task list. You can view all tasks and due times in the Tasks hub.",
        toolCalls: [
          {
            id: `call_task_${Date.now()}`,
            name: "add_task",
            args: { title: originalText, dueAt: "Today · 6:00 PM" },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // 10. Memory
    if (lower.includes("remember") || lower.includes("yaad rakh")) {
      return {
        text: "Done! Permanent fact saved to Ultron's long-term memory. It will persist across all future conversations.",
        toolCalls: [
          {
            id: `call_mem_${Date.now()}`,
            name: "remember",
            args: { fact: originalText },
            needsApproval: false,
          },
        ],
        isDemo: true,
      };
    }

    // Default assistant response
    return {
      text: "Ultron systems operational. Voice recognition calibrated, YouTube APIs connected, Google Calendar synced, and market trackers live. Batao Shivang, what's our next move?",
      isDemo: true,
    };
  }
}

export const geminiAdapter = new GeminiAdapter();
