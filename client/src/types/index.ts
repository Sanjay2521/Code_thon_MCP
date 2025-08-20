export interface User {
  id: number;
  email: string;
  role: 'candidate' | 'admin';
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  description: string;
}

export interface UserSkill extends Skill {
  proficiency_level: number;
  assigned_correctly: boolean;
}

export interface Assessment {
  id: number;
  user_id: number;
  skill_id: number;
  type: 'ai' | 'viva' | 'candidate';
  score: number;
  questions: Question[];
  answers: Answer[];
  completed: boolean;
  created_at: string;
}

export interface Question {
  id: string;
  question: string;
  options?: string[];
  correct?: number;
  type: 'multiple-choice' | 'text' | 'code';
}

export interface Answer {
  questionId: string;
  answer: string | number;
  score?: number;
}

export interface AppState {
  user: User | null;
  skills: Skill[];
  userSkills: UserSkill[];
  currentAssessment: Assessment | null;
  loading: boolean;
  error: string | null;
}