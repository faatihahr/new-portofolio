export interface Project {
  id: number;
  title: string;
  category: 'frontend' | 'backend' | 'fullstack';
  image: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  icon: React.ReactNode;
  title: string;
  skills: { name: string; icon: string }[];
  color: 'pink' | 'yellow' | 'green';
  delay: string;
}

export interface SkillBarData {
  name: string;
  percentage: number;
  gradient: string;
  delay: string;
}

export interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'filled' | 'outlined';
}

export interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
  onClick?: () => void;
}

export interface SkillCardProps extends SkillCategory {}

export interface SkillBarProps extends SkillBarData {}

export interface FloatingDecorationProps {
  className: string;
  delay?: number;
}

export interface SectionTransitionProps {
  from: string;
  to: string;
}

export interface HeroSectionProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  filteredProjects: Project[];
  isVisible: boolean;
  scrollY: number;
  onProjectClick: (project: Project) => void;
}
