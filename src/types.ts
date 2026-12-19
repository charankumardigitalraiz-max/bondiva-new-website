export type CallMode = 'audio' | 'video';

export interface HostProfile {
  id: string;
  name: string;
  role: string;
  topic: string;
  languages: string[];
  status: 'online' | 'in-call';
  supportsVideo: boolean;
  supportsAudio: boolean;
  rating: number;
  callsCompleted: number;
  latencyMs: number;
  avatarColor: string;
  initials: string;
  bio: string;
}

export interface ChatMessage {
  id: string;
  sender: 'you' | 'host';
  text: string;
  time: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: string;
  payPerMinPrice: string;
  highlighted?: boolean;
  features: string[];
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
