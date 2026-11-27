import { NextRequest, NextResponse } from "next/server";
import { youtubeAdapter } from "@/lib/integrations/youtube";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action") || "all";
    const range = (searchParams.get("range") || "28") as "28" | "60" | "90";

    if (action === "stats") {
      const stats = await youtubeAdapter.getChannelStats();
      return NextResponse.json(stats);
    }

    if (action === "analytics") {
      const analytics = await youtubeAdapter.getAnalytics(range);
      return NextResponse.json(analytics);
    }

    if (action === "videos") {
      const videos = await youtubeAdapter.listRecentVideos();
      return NextResponse.json(videos);
    }

    if (action === "ideas") {
      const ideas = await youtubeAdapter.generateVideoIdeas();
      return NextResponse.json(ideas);
    }

    if (action === "comments") {
      const comments = await youtubeAdapter.draftCommentReplies();
      return NextResponse.json(comments);
    }

    // Default: Return full YouTube creator suite state
    const [stats, analytics, videos, ideas, comments] = await Promise.all([
      youtubeAdapter.getChannelStats(),
      youtubeAdapter.getAnalytics(range),
      youtubeAdapter.listRecentVideos(),
      youtubeAdapter.generateVideoIdeas(),
      youtubeAdapter.draftCommentReplies(),
    ]);

    return NextResponse.json({
      stats: stats.data,
      analytics: analytics.data,
      videos: videos.data,
      ideas: ideas.data,
      comments: comments.data,
      isDemo: stats.isDemo,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, payload } = body;

    if (action === "comment_reply") {
      const result = await youtubeAdapter.postCommentReply(payload.commentId, payload.replyText);
      return NextResponse.json(result);
    }

    if (action === "schedule_upload") {
      const result = await youtubeAdapter.scheduleUpload(payload);
      return NextResponse.json(result);
    }

    if (action === "generate_ideas") {
      const result = await youtubeAdapter.generateVideoIdeas(payload.topic);
      return NextResponse.json(result);
    }

    if (action === "write_script") {
      const result = await youtubeAdapter.writeScript(payload.idea, payload.lengthMinutes);
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
