export type OfficeSection =
  | 'waiting-room'
  | 'your-case'
  | 'briefs'
  | 'past-cases'
  | 'library';

export type MessageSender = 'bot' | 'user';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  quickReplies?: string[];
}

export interface CaseSummary {
  category: string;
  urgency: 'عادی' | 'متوسط' | 'فوری';
  description: string;
}

export interface SolvedCase {
  id: string;
  title: string;
  category: string;
  challenge: string;
  outcome: string;
  date: string;
}

export interface LegalBook {
  id: string;
  title: string;
  subtitle: string;
  spineColor: string;
  accentColor: string;
  chapters: { title: string; content: string }[];
}

export interface LegalTipPage {
  pageNumber: number;
  title: string;
  content: string;
  tag: string;
}

export interface UserProfile {
  fullName: string;
}

export interface UserCaseItem {
  id: string;
  title: string;
  category: string;
  status: 'در حال بررسی' | 'منتظر تایید وکیل' | 'گفت‌وگو فعال';
  createdAt: string;
  messages: ChatMessage[];
}
