import { MemoryItem, TaskItem } from "../../types";

export const initialMemories: MemoryItem[] = [
  {
    id: "mem-1",
    key: "Creator Profile",
    value: "Name: Shivang. Channel: 'Beyond The Unknown' (46K+ subscribers). Tech creator focusing on autonomous AI, developer tooling & future tech.",
    createdAt: "2024-11-01",
    category: "Identity",
  },
  {
    id: "mem-2",
    key: "Upload Schedule",
    value: "Publishes long-form deep dives twice a week: Tuesdays & Fridays at 7:00 PM IST.",
    createdAt: "2024-11-05",
    category: "Operations",
  },
  {
    id: "mem-3",
    key: "Voice & Tone Preference",
    value: "Crisp, confident, analytical, slightly contrarian. Loves answering in natural Hinglish with technical accuracy. No fluff or clickbait jargon.",
    createdAt: "2024-11-10",
    category: "Persona",
  },
  {
    id: "mem-4",
    key: "Sponsor Guardrails",
    value: "Standard deal floor is $1,800 or ₹1.5L for a 60s integrated mid-roll. Never accepts gambling, crypto casino, or unverified drop-shipping products.",
    createdAt: "2024-11-15",
    category: "Business",
  },
  {
    id: "mem-5",
    key: "Hardware Setup",
    value: "Sony A7S III (24-70mm f/2.8 GM), Shure SM7B into Rodecaster Pro II, Studio key light 6500K with subtle cyan & orange backlight accents.",
    createdAt: "2024-11-20",
    category: "Studio",
  },
];

export const initialTasks: TaskItem[] = [
  {
    id: "task-1",
    title: "Finalize script hook for 'The Death of SaaS' video",
    dueAt: "Today · 4:00 PM",
    done: true,
    source: "Chat with Ultron",
    priority: "high",
  },
  {
    id: "task-2",
    title: "Approve 60s sponsor segment talking points for boAt",
    dueAt: "Today · 5:30 PM",
    done: false,
    source: "boAt Meeting Sync",
    priority: "high",
  },
  {
    id: "task-3",
    title: "Review video editor Vikram's rough cut v1",
    dueAt: "Tonight · 8:00 PM",
    done: false,
    source: "Calendar Review Event",
    priority: "medium",
  },
  {
    id: "task-4",
    title: "Review RSI & volume on RELIANCE before tomorrow's shoot",
    dueAt: "Tomorrow · 9:30 AM",
    done: false,
    source: "Watchlist Update",
    priority: "low",
  },
  {
    id: "task-5",
    title: "Schedule tomorrow's upload metadata in YouTube Lab",
    dueAt: "Tomorrow · 6:00 PM",
    done: false,
    source: "Script Lab",
    priority: "medium",
  },
];
