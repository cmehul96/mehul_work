import React from 'react'; // Added for React.CSSProperties

export type ThemeMode = 'light' | 'dark';

export interface NavItem {
  name: string;
  href: string;
}

export interface ContactInfo {
  name:string;
  title: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinDisplay: string;
  tagline: string;
  briefIntro: string;
}

export interface ExperienceItemData {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  logoSeed?: string; // For picsum seed
}

export interface Skill {
  id: string;
  name: string;
  category?: string;
  icon?: React.FC<IconProps>; // Added optional icon
}

export interface EducationInfo {
  degree: string;
  institution: string;
  cgpa: string;
  duration: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
  tags: string[];
  problem: string | React.ReactNode;
  solution: string | React.ReactNode;
  impact: string | React.ReactNode;
  year?: string;
  client?: string;
  detailedMethodology: string[];
  keyLearnings: string[];
  role?: string;
}

// For SVG Icon components
export interface IconProps {
  className?: string;
  style?: React.CSSProperties; // Added optional style property
}