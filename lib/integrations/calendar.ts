import { mockMeetings } from "./mocks/mockCalendar";
import { MeetingItem } from "../types";

export class CalendarAdapter {
  private meetings: MeetingItem[] = [...mockMeetings];

  isLive(): boolean {
    return Boolean(
      process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET
    );
  }

  async listEvents(daysAhead: number = 3): Promise<{ data: MeetingItem[]; isDemo: boolean }> {
    return {
      data: this.meetings,
      isDemo: !this.isLive(),
    };
  }

  async createEvent(payload: {
    title: string;
    startTime: string;
    endTime: string;
    guests?: string[];
  }): Promise<{ success: boolean; event: MeetingItem; isDemo: boolean }> {
    const newEvent: MeetingItem = {
      id: `meet_${Date.now()}`,
      title: payload.title,
      startTime: payload.startTime,
      endTime: payload.endTime,
      guests: payload.guests || [],
      meetUrl: `https://meet.google.com/ultron-${Math.random().toString(36).substring(2, 7)}`,
      botStatus: "idle",
      summary: "Newly scheduled calendar event.",
    };

    this.meetings.unshift(newEvent);

    return {
      success: true,
      event: newEvent,
      isDemo: !this.isLive(),
    };
  }
}

export const calendarAdapter = new CalendarAdapter();
