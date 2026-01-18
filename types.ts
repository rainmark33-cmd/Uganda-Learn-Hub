
export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  REFUGEE = 'REFUGEE',
  ENTREPRENEUR = 'ENTREPRENEUR',
  ADMIN = 'ADMIN'
}

export enum CourseCategory {
  KIDS_CODING = 'KIDS_CODING',
  INCLUSIVE_LEARNING = 'INCLUSIVE_LEARNING',
  SCHOOLS = 'SCHOOLS',
  DIGITAL_SKILLS = 'DIGITAL_SKILLS',
  CYBERSECURITY = 'CYBERSECURITY',
  ENTREPRENEURSHIP = 'ENTREPRENEURSHIP',
  REFUGEES = 'REFUGEES',
  TEACHERS = 'TEACHERS',
  CAREER = 'CAREER',
  LEADERSHIP = 'LEADERSHIP',
  GENERAL = 'GENERAL'
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
  type: 'text' | 'video' | 'audio' | 'quiz' | 'code';
  isDownloaded?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  thumbnail: string;
  lessons: Lesson[];
  instructor: string;
  progress?: number;
  hasCertificate: boolean;
  isFastTrackEnabled?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  language: 'English' | 'Swahili' | 'Luganda';
  completedCourses: string[];
  profileImage?: string; 
  password?: string;
}
