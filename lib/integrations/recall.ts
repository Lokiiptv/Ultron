import { mockBotStatuses, NoteTakerBotStatus } from "./mocks/mockRecall";

export class RecallAdapter {
  private apiKey: string | undefined;
  private region: string;
  private activeBots: Map<string, NoteTakerBotStatus> = new Map(Object.entries(mockBotStatuses));

  constructor() {
    this.apiKey = process.env.RECALL_API_KEY;
    this.region = process.env.RECALL_REGION || "us-west-2";
  }

  isLive(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  async sendNoteTaker(
    meetUrl: string,
    meetingTitle?: string
  ): Promise<{ success: boolean; bot: NoteTakerBotStatus; isDemo: boolean }> {
    const botId = `recall_bot_${Date.now()}`;
    const bot: NoteTakerBotStatus = {
      botId,
      meetUrl,
      // Mandatory requirement: bot's display name must clearly say it's an AI note-taker
      displayName: "Ultron (AI Note-Taker Assistant)",
      status: "joining",
      recordingDuration: "00:00",
      liveSnippet: "Ultron AI bot is requesting permission to enter the meeting room...",
    };

    if (this.isLive()) {
      try {
        const res = await fetch(`https://${this.region}.recall.ai/api/v1/bot`, {
          method: "POST",
          headers: {
            Authorization: `Token ${this.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            meeting_url: meetUrl,
            bot_name: "Ultron (AI Note-Taker Assistant)",
          }),
        });

        if (res.ok) {
          const data = await res.json();
          bot.botId = data.id || botId;
          this.activeBots.set(bot.botId, bot);
          return { success: true, bot, isDemo: false };
        }
      } catch (err: any) {
        console.warn("Recall live API error, falling back to demo mode:", err.message);
      }
    }

    // Demo Mode Simulation
    this.activeBots.set(botId, bot);

    // Simulate transition from joining to in_call
    setTimeout(() => {
      const b = this.activeBots.get(botId);
      if (b) {
        b.status = "in_call";
        b.recordingDuration = "01:15";
        b.liveSnippet = "Ultron joined the call. Note-taking active.";
      }
    }, 4000);

    return {
      success: true,
      bot,
      isDemo: true,
    };
  }

  async getBotStatus(botId: string): Promise<NoteTakerBotStatus | null> {
    return this.activeBots.get(botId) || null;
  }

  async listAllBots(): Promise<NoteTakerBotStatus[]> {
    return Array.from(this.activeBots.values());
  }
}

export const recallAdapter = new RecallAdapter();
