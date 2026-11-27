export interface NoteTakerBotStatus {
  botId: string;
  meetUrl: string;
  displayName: string;
  status: "idle" | "joining" | "in_call" | "done";
  recordingDuration: string;
  liveSnippet?: string;
}

export const mockBotStatuses: Record<string, NoteTakerBotStatus> = {
  "meet-2": {
    botId: "recall_bot_88291a",
    meetUrl: "https://meet.google.com/abc-edit-sync",
    displayName: "Ultron (AI Note-Taker Assistant)",
    status: "in_call",
    recordingDuration: "18m 42s",
    liveSnippet: "Vikram: 'Let's tighten the B-roll cut from 01:45 to 02:10 so the visual pace stays dynamic...'",
  },
  "meet-1": {
    botId: "recall_bot_77123b",
    meetUrl: "https://meet.google.com/xyz-boat-tech",
    displayName: "Ultron (AI Note-Taker Assistant)",
    status: "done",
    recordingDuration: "42m 10s",
    liveSnippet: "Session concluded. Transcript generated and analyzed with Gemini.",
  },
};
