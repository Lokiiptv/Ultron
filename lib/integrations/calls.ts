import { mockCalls, mockReceptionistSettings } from "./mocks/mockCalls";
import { CallLogItem } from "../types";

export class CallsAdapter {
  private apiKey: string | undefined;
  private provider: string;
  private calls: CallLogItem[] = [...mockCalls];
  private settings = { ...mockReceptionistSettings };

  constructor() {
    this.apiKey = process.env.VAPI_API_KEY;
    this.provider = process.env.CALLS_PROVIDER || "vapi";
  }

  isLive(): boolean {
    return Boolean(this.apiKey && this.apiKey.trim().length > 5);
  }

  async getCallLogs(limit: number = 10): Promise<{ data: CallLogItem[]; isDemo: boolean }> {
    return {
      data: this.calls.slice(0, limit),
      isDemo: !this.isLive(),
    };
  }

  async getReceptionistSettings() {
    return {
      data: this.settings,
      isDemo: !this.isLive(),
    };
  }

  async updateReceptionistSettings(newSettings: Partial<typeof mockReceptionistSettings>) {
    this.settings = { ...this.settings, ...newSettings };
    return {
      success: true,
      data: this.settings,
      isDemo: !this.isLive(),
    };
  }

  async initiateCallBack(callerId: string): Promise<{ success: boolean; message: string; isDemo: boolean }> {
    const call = this.calls.find((c) => c.id === callerId);
    return {
      success: true,
      message: `Outbound call requested to ${call ? call.caller : "contact"}. Connecting via ${this.provider.toUpperCase()} Agent.`,
      isDemo: !this.isLive(),
    };
  }
}

export const callsAdapter = new CallsAdapter();
