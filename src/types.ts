export interface Project {
  id: string;
  title: string;
  category: 'Abaya Collections' | 'Luxury Modestwear' | 'Couture Designs' | 'Production Projects' | 'Fashion Development';
  description: string;
  image: string;
  details: string[];
  year: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 for percentage progress and animation
  category: 'Design' | 'Technical' | 'Management';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: string; // for dynamic icon mapping
}
