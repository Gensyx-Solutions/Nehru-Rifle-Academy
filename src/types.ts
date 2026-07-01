export type WeaponType = "Air Rifle" | "Air Pistol";

export interface ScoreSession {
  id: string;
  date: string;
  weapon: WeaponType;
  shotsCount: number; // e.g. 10, 20, 30, 40, 60
  totalScore: number;
  maxScore: number; // e.g. shotsCount * 10.9 or shotsCount * 10
  series: number[]; // individual series averages or points
  notes: string;
}

export interface LaneBooking {
  id: string;
  name: string;
  date: string;
  timeSlot: string;
  laneNumber: number;
  weapon: WeaponType;
  status: "confirmed" | "cancelled";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
