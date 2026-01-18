
import React from 'react';
import { 
  BookOpen, Users, Briefcase, Code, ShieldCheck, Terminal, 
  Accessibility, Zap, HeartHandshake, GraduationCap, FileUser, Users2 
} from 'lucide-react';
import { CourseCategory, Course } from './types';

export const CATEGORY_INFO = {
  [CourseCategory.KIDS_CODING]: {
    label: 'Kids Coding',
    icon: <Terminal className="w-5 h-5" />,
    color: 'bg-cyan-100 text-cyan-600',
    description: 'Ages 7–14: Intro to Logic & Games'
  },
  [CourseCategory.INCLUSIVE_LEARNING]: {
    label: 'Ability Hub',
    icon: <Accessibility className="w-5 h-5" />,
    color: 'bg-rose-100 text-rose-600',
    description: 'Accessible Skills for All Learners'
  },
  [CourseCategory.SCHOOLS]: {
    label: 'School Support',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'bg-blue-100 text-blue-600',
    description: 'Academic Prep & UNEB Revision'
  },
  [CourseCategory.DIGITAL_SKILLS]: {
    label: 'Digital Skills',
    icon: <Code className="w-5 h-5" />,
    color: 'bg-purple-100 text-purple-600',
    description: 'Coding, Web & App Development'
  },
  [CourseCategory.CYBERSECURITY]: {
    label: 'Cybersecurity',
    icon: <ShieldCheck className="w-5 h-5" />,
    color: 'bg-indigo-100 text-indigo-600',
    description: 'Online Safety & Data Protection'
  },
  [CourseCategory.ENTREPRENEURSHIP]: {
    label: 'Entrepreneurship',
    icon: <Briefcase className="w-5 h-5" />,
    color: 'bg-orange-100 text-orange-600',
    description: 'MSME & Business Growth'
  },
  [CourseCategory.REFUGEES]: {
    label: 'Refugee & NGO',
    icon: <HeartHandshake className="w-5 h-5" />,
    color: 'bg-green-100 text-green-600',
    description: 'Livelihoods & Humanitarian Learning'
  },
  [CourseCategory.TEACHERS]: {
    label: 'Teachers Hub',
    icon: <GraduationCap className="w-5 h-5" />,
    color: 'bg-emerald-100 text-emerald-600',
    description: 'Digital Teaching & Course Creation'
  },
  [CourseCategory.CAREER]: {
    label: 'Career Hub',
    icon: <FileUser className="w-5 h-5" />,
    color: 'bg-amber-100 text-amber-600',
    description: 'Job Readiness & Freelancing'
  },
  [CourseCategory.LEADERSHIP]: {
    label: 'Leadership Hub',
    icon: <Users2 className="w-5 h-5" />,
    color: 'bg-violet-100 text-violet-600',
    description: 'Community Leadership & Management'
  },
  [CourseCategory.GENERAL]: {
    label: 'General',
    icon: <Users className="w-5 h-5" />,
    color: 'bg-slate-100 text-slate-600',
    description: 'General Learning'
  }
};

export const MOCK_COURSES: Course[] = [
  {
    id: 'kc_1',
    title: 'Introduction to Coding (Scratch)',
    description: 'Learn the basics of logic by dragging blocks to create stories.',
    category: CourseCategory.KIDS_CODING,
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
    instructor: 'Developer Jere',
    hasCertificate: true,
    lessons: [
      { id: 'kc1_1', title: 'What is a Sprite?', content: 'A sprite is a character that performs actions in your code.', duration: '10m', type: 'text' },
    ]
  },
  {
    id: 'ah_1',
    title: 'Digital Literacy for All Abilities',
    description: 'Learning how to navigate phones and apps with accessibility tools.',
    category: CourseCategory.INCLUSIVE_LEARNING,
    thumbnail: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=400',
    instructor: 'Auntie Mary',
    hasCertificate: true,
    lessons: [
      { id: 'ah1_1', title: 'Using Screen Readers', content: 'How to hear what is on your screen using TalkBack.', duration: '15m', type: 'audio' },
    ]
  },
  {
    id: 'ss_1',
    title: 'Mathematics (P.7 Revision)',
    description: 'Prepare for your PLE with these focused math lessons.',
    category: CourseCategory.SCHOOLS,
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400',
    instructor: 'Mzee Okello',
    hasCertificate: true,
    lessons: [
      { id: 'ss1_1', title: 'Sets and Fractions', content: 'Mastering set theory and fractional operations.', duration: '20m', type: 'text' },
    ]
  },
  {
    id: 'ds_1',
    title: 'Web Design (HTML & CSS)',
    description: 'Start your career by learning how to build modern websites.',
    category: CourseCategory.DIGITAL_SKILLS,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400',
    instructor: 'Kampala Tech',
    hasCertificate: true,
    lessons: [
      { id: 'ds1_1', title: 'HTML Skeleton', content: 'Every website starts with a basic HTML structure.', duration: '12m', type: 'code' },
    ]
  },
  {
    id: 'cs_1',
    title: 'Online Safety & Data Protection',
    description: 'Keep your personal information and mobile money safe.',
    category: CourseCategory.CYBERSECURITY,
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400',
    instructor: 'DVC Security',
    hasCertificate: true,
    lessons: [
      { id: 'cs1_1', title: 'Avoiding Phishing', content: 'How to spot fake messages asking for your PIN.', duration: '10m', type: 'text' },
    ]
  },
  {
    id: 'en_1',
    title: 'Digital Marketing for MSMEs',
    description: 'Scale your business by reaching customers on WhatsApp and FB.',
    category: CourseCategory.ENTREPRENEURSHIP,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
    instructor: 'Business Hub UG',
    hasCertificate: true,
    lessons: [
      { id: 'en1_1', title: 'WhatsApp Business', content: 'Setting up your catalog to sell more products.', duration: '15m', type: 'video' },
    ]
  }
];
