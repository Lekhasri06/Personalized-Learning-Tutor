export type SubjectId = 'math' | 'physics' | 'history' | 'cs';

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string; // Lucide icon name
  description: string;
  progress: number; // 0 to 1
  recentTopic?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: Source[]; // RAG sources
  thinking?: string; // Optional "thinking" process visualization
}

export interface Source {
  id: string;
  title: string;
  snippet: string;
  relevance: number;
}

export interface LearnerProfile {
  name: string;
  grade: string;
  goals: string[];
  skills: Record<SubjectId, SkillNode[]>;
}

export interface SkillNode {
  topic: string;
  proficiency: number; // 0 to 1
  status: 'novice' | 'learning' | 'mastered';
}
