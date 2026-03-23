/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'student' | 'teacher' | 'parent';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  displayName: string;
  photoURL?: string;
  createdAt: string;
}

export interface StudentProfile {
  uid: string;
  level: number;
  points: number;
  mastery: Record<string, number>; // topic -> score (0-100)
  teacherId?: string;
  parentId?: string;
}

export interface Question {
  id: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  content: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface Exam {
  id: string;
  title: string;
  duration: number; // in minutes
  questionIds: string[];
  totalPoints: number;
}

export interface ExamResult {
  id: string;
  studentId: string;
  examId: string;
  score: number;
  answers: number[];
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}
