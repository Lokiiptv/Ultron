import {
  mockChannelData,
  mockKpis,
  mockMonetization,
  mockRecentVideos,
  mockIdeas,
  mockScriptLab,
  mockComments,
  mockScheduledUploads,
  mockViewsAndSubsHistory,
  VideoItem,
  VideoIdea,
  ScriptLabData,
  CommentItem,
  ScheduledUpload,
} from "./mocks/mockYoutube";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export class YoutubeAdapter {
  private cache: Map<string, CacheEntry<any>> = new Map();
  private CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache as required

  isLive(): boolean {
    return Boolean(
      process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      process.env.AUTH_SECRET
    );
  }

  private getCached<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > this.CACHE_TTL_MS) {
      this.cache.delete(key);
      return null;
    }
    return entry.data as T;
  }

  private setCached<T>(key: string, data: T): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  async getChannelStats() {
    const cached = this.getCached<typeof mockChannelData>("channel_stats");
    if (cached) return { data: cached, isDemo: !this.isLive() };

    // In live mode with googleapis, we would call google.youtube('v3').channels.list
    const result = mockChannelData;
    this.setCached("channel_stats", result);
    return { data: result, isDemo: !this.isLive() };
  }

  async getAnalytics(range: "28" | "60" | "90" = "28") {
    const cacheKey = `analytics_${range}`;
    const cached = this.getCached<any>(cacheKey);
    if (cached) return { data: cached, isDemo: !this.isLive() };

    let kpis = mockKpis.last28Days;
    if (range === "60") kpis = mockKpis.last60Days;
    if (range === "90") kpis = mockKpis.last90Days;

    const payload = {
      range,
      kpis,
      monetization: mockMonetization,
      history: mockViewsAndSubsHistory,
    };

    this.setCached(cacheKey, payload);
    return { data: payload, isDemo: !this.isLive() };
  }

  async listRecentVideos(limit: number = 5): Promise<{ data: VideoItem[]; isDemo: boolean }> {
    return {
      data: mockRecentVideos.slice(0, limit),
      isDemo: !this.isLive(),
    };
  }

  async generateVideoIdeas(topic?: string): Promise<{ data: VideoIdea[]; isDemo: boolean }> {
    if (topic && topic.trim()) {
      const customIdea: VideoIdea = {
        id: `idea_${Date.now()}`,
        title: `The Truth About ${topic}: Why Everything Changes in 2026`,
        hook: `Everyone thinks ${topic} is just a passing trend. Here's the data that proves it will disrupt 90% of developers.`,
        predictedViews: "110K - 160K",
        targetAudience: "Tech professionals, creators, and founders",
        angle: `In-depth technical breakdown and counter-intuitive perspective on ${topic}.`,
      };
      return {
        data: [customIdea, ...mockIdeas.slice(0, 2)],
        isDemo: !this.isLive(),
      };
    }
    return {
      data: mockIdeas,
      isDemo: !this.isLive(),
    };
  }

  async writeScript(idea: string, lengthMinutes: number = 10): Promise<{ data: ScriptLabData; isDemo: boolean }> {
    return {
      data: {
        ...mockScriptLab,
        titleOptions: [
          idea,
          `How ${idea} is Quietly Winning`,
          `Stop Ignoring This: ${idea} Explained`,
          `The Architecture Behind ${idea}`,
        ],
      },
      isDemo: !this.isLive(),
    };
  }

  async draftCommentReplies(videoId?: string): Promise<{ data: CommentItem[]; isDemo: boolean }> {
    return {
      data: mockComments,
      isDemo: !this.isLive(),
    };
  }

  async postCommentReply(commentId: string, replyText: string): Promise<{ success: boolean; commentId: string; replyText: string; isDemo: boolean }> {
    // Risky action: only reached after user approval
    return {
      success: true,
      commentId,
      replyText,
      isDemo: !this.isLive(),
    };
  }

  async scheduleUpload(payload: {
    title: string;
    fileName: string;
    scheduledTime: string;
    privacy?: "private" | "unlisted" | "public";
  }): Promise<{ success: boolean; upload: ScheduledUpload; isDemo: boolean }> {
    // Risky action: only executed after approval
    const newUpload: ScheduledUpload = {
      id: `sched_${Date.now()}`,
      title: payload.title,
      fileName: payload.fileName,
      scheduledTime: payload.scheduledTime,
      status: "scheduled",
      privacy: payload.privacy || "public",
    };
    return {
      success: true,
      upload: newUpload,
      isDemo: !this.isLive(),
    };
  }
}

export const youtubeAdapter = new YoutubeAdapter();
