
export enum AppMode {
  DASHBOARD = 'DASHBOARD',
  MARKETPLACE = 'MARKETPLACE',
  AI_SCOUT = 'AI_SCOUT',
  CONTENT_INTEL = 'CONTENT_INTEL',
  COACH_LIVE = 'COACH_LIVE'
}

export type UserRole = 'BRAND' | 'INFLUENCER';

export interface InfluencerProfile {
  id: string;
  name: string;
  handle: string;
  niche: string;
  platform: 'Instagram' | 'YouTube' | 'TikTok' | 'LinkedIn' | 'Twitch';
  followers: string;
  engagement: string;
  score: number;
  bio?: string;
  image?: string; 
  tags?: string[];
  hourlyRate?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  chartData?: any[]; 
  influencerData?: InfluencerProfile[];
  timestamp: number;
}

export interface IconProps {
  className?: string;
  size?: number;
}
