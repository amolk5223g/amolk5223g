export interface Student {
  id: string;
  full_name: string;
  grade: string;
  avatar_url?: string;
  total_study_time: number;
  focus_score_avg: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface QuizOption {
  text: string;
  isCorrect: boolean;
}

export interface QuizAttempt {
  id: string;
  student_id: string;
  question_id: string;
  selected_option: number;
  is_correct: boolean;
  time_taken: number;
  attempted_at: string;
}

export interface StudySession {
  id: string;
  student_id: string;
  subject: string;
  duration: number;
  focus_score: number;
  session_date: string;
}

export interface StudyMaterial {
  id: string;
  student_id: string;
  title: string;
  subject: string;
  file_url: string;
  file_type: 'pdf' | 'video' | 'note';
  created_at: string;
}

export interface ChatMessage {
  id: string;
  student_id: string;
  message: string;
  is_user: boolean;
  created_at: string;
}
