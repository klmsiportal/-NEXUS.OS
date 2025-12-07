export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  VISION = 'VISION',
  DATA = 'DATA',
  MARKETPLACE = 'MARKETPLACE'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  category?: string;
}

export interface AnalyticsReport {
  title: string;
  summary: string;
  data: ChartDataPoint[];
}

export enum ModelType {
  TEXT = 'gemini-2.5-flash',
  IMAGE = 'gemini-2.5-flash-image',
  DATA = 'gemini-2.5-flash'
}