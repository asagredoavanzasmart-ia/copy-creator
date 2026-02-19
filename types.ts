import React from 'react';

export interface SectionContent {
  preTitle?: string;
  title: string;
  postTitle?: string;
  ctaText?: string;
  ctaLink?: string;
  description?: string;
  buttonColor?: 'primary' | 'secondary' | 'accent';
  buttonVariant?: 'filled' | 'outlined';
}

export interface HelloBarContent {
  message: string;
  whatsappText: string;
  whatsappLink: string;
  emailText: string;
  emailLink: string;
}

export interface Testimonial {
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface Service {
  id: string;
  image: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export interface Bonus {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  iconType: 'address' | 'phone' | 'email' | 'clock';
}

export interface ContactInfo {
  whatsapp: string;
  whatsappLink: string;
  email: string;
  emailLink: string;
  phone: string;
  phoneLink: string;
  mapEmbedUrl: string;
  address: string;
  hours: string[];
  items?: ContactItem[]; // Optional dynamic items
}

export interface Achievement {
  prefix?: string;
  value: number;
  suffix?: string;
  description: string;
}

export interface ComparisonRow {
  feature: string;
  ours: boolean;
  theirs: boolean;
}

export interface ComparisonTableContent {
  ourLabel: string;
  theirLabel: string;
  rows: ComparisonRow[];
}

export interface ThemeToggleProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
}