import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface Experience {
  id: string;
  role: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year?: string;
}

export interface Publication {
  id: string;
  title: string;
  type: 'Paper' | 'Seminar' | 'Article' | 'Interview';
  venue: string;
  date: string;
  link?: string;
}

export interface FeedbackItem {
  id: string;
  author: string;
  role: string;
  text: string;
  isAward?: boolean;
}