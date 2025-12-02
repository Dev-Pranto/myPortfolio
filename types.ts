import React from 'react';

export type Page = 'home' | 'about' | 'projects' | 'contact';

export interface Project {
  id: number;
  title: string;
  category: 'Automation & Data' | 'AI Research' | 'AI Engineering';
  description: string;
  metric: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: React.ReactNode;
}