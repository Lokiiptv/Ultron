import { MeetingItem } from "../../types";

export const mockMeetings: MeetingItem[] = [
  {
    id: "meet-1",
    title: "Brand Sponsorship Sync · boAt Audio Q3 Launch",
    startTime: "Today · 3:30 PM",
    endTime: "4:15 PM IST",
    meetUrl: "https://meet.google.com/xyz-boat-tech",
    guests: ["rohan.s@boat-lifestyle.com", "marketing@boat-lifestyle.com"],
    botStatus: "idle",
    summary: "Pre-briefing on 60-second integrated sponsorship segment for upcoming headphone launch. Need to finalize deliverables & key talking points.",
    decisions: [
      "Agreed on 60s mid-roll placement in next AI hardware video",
      "Deliver draft cut by Thursday 5 PM IST",
      "Include custom affiliate link & promo code ULTRON20",
    ],
    actionItems: [
      "Receive sample unit from courier by Tuesday",
      "Record b-roll with futuristic lighting setup",
      "Send script draft to Rohan for brand compliance check",
    ],
  },
  {
    id: "meet-2",
    title: "Video Edit Review · 'The Death of SaaS' Draft 1",
    startTime: "Today · 6:00 PM",
    endTime: "6:45 PM IST",
    meetUrl: "https://meet.google.com/abc-edit-sync",
    guests: ["vikram.editor@beyondtheunknown.com"],
    botStatus: "in_call",
    summary: "Reviewing first rough cut of the autonomous agent video. Trimming pacing in section 2.",
    decisions: [
      "Cut 45 seconds from the intro hook to get retention above 75%",
      "Add kinetic typography on the statistics cards at 01:20",
      "Use neon orange sound effects on Ultron core transitions",
    ],
    actionItems: [
      "Vikram to export v2 cut tonight by 11 PM",
      "Prepare custom thumbnail candidates in Script Lab",
    ],
  },
  {
    id: "meet-3",
    title: "Creator Collective Podcast Guest Appearance",
    startTime: "Tomorrow · 11:00 AM",
    endTime: "12:30 PM IST",
    meetUrl: "https://meet.google.com/pod-creator-live",
    guests: ["tanmay@creatorpod.in", "hosts@creatorpod.in"],
    botStatus: "idle",
    summary: "Live episode on 'How Creators Are Automating Their Entire Production Pipeline with AI'.",
    decisions: [],
    actionItems: [
      "Test microphone and Elgato Cam Link 30 mins prior",
      "Prepare 3 concrete examples of Ultron handling creator workflows",
    ],
  },
];
