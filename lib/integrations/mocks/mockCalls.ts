import { CallLogItem } from "../../types";

export const mockCalls: CallLogItem[] = [
  {
    id: "call-1",
    caller: "Rohan Sharma (boAt Audio)",
    phone: "+91 98201 44921",
    startedAt: "Today · 1:15 PM",
    durationSeconds: 142,
    summary: "Called to confirm contract sign-off for next week's dedicated video sponsor slot. Ultron AI Receptionist collected his updated timeline and verified email delivery.",
    intent: "Brand deal",
  },
  {
    id: "call-2",
    caller: "Simran Kaur (Creator Talent Agency)",
    phone: "+91 91672 88301",
    startedAt: "Yesterday · 5:40 PM",
    durationSeconds: 210,
    summary: "Inquired about speaking slot at the Bengaluru AI Creators Summit in December. Receptionist informed business hours and forwarded contact email.",
    intent: "Agency",
  },
  {
    id: "call-3",
    caller: "Unknown Caller",
    phone: "+91 80020 99912",
    startedAt: "Yesterday · 2:10 PM",
    durationSeconds: 18,
    summary: "Automated robocall offering credit card pre-approvals. AI Receptionist filtered caller and auto-flagged as spam.",
    intent: "Spam",
  },
  {
    id: "call-4",
    caller: "Vikram (Video Editor)",
    phone: "+91 98450 12093",
    startedAt: "2 days ago · 8:20 PM",
    durationSeconds: 85,
    summary: "Quick sync regarding missing b-roll files for the Antigravity deep dive. Noted drive link sent.",
    intent: "Personal",
  },
];

export const mockReceptionistSettings = {
  enabled: true,
  provider: "Vapi (ElevenLabs Agent)",
  greetingText: "Namaste! I am Ultron, Shivang's personal AI receptionist. Shivang is currently recording in studio. How can I assist you with your inquiry or brand proposal?",
  businessHours: "10:00 AM - 7:00 PM IST (Mon - Sat)",
  collectFields: ["Caller Name", "Company / Agency", "Budget or Purpose", "Call-back Number"],
  forwardRules: "Forward immediately to personal mobile if intent is 'Urgent Family' or pre-whitelisted VIP number.",
  webhookStatus: "Active · 200 OK",
};
