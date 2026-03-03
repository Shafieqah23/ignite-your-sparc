
export enum AssociateLevel {
  PASSENGER = 'Passenger',
  PILOT = 'Pilot',
  ARCHITECT = 'Architect'
}

export interface LabDeliverable {
  title: string;
  type: 'text' | 'file' | 'code' | 'visualization' | 'image' | 'video';
  description: string;
}

export interface ResourceLink {
  title: string;
  url: string;
  type: 'paper' | 'doc' | 'video' | 'slide';
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number; // index of options
  explanation: string;
}

export interface Chapter {
  id: string;
  title: string;
  focus: string;
  lore: string;
  readingContent: string; // Long-form textbook content
  objective: string;
  deliverables: LabDeliverable[];
  metric?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime?: string; // e.g., "15 mins"
  videoUrl?: string | string[]; // single or multiple YouTube embed URLs
  resources?: ResourceLink[];
  quizzes?: QuizQuestion[];
}

export interface Part {
  title: string;
  description: string;
  chapters: Chapter[];
}

export interface UserProgress {
  completedChapters: string[];
  currentLevel: AssociateLevel;
  totalPoints: number;
}

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}
