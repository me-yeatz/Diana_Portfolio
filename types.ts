
export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  tasks: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ProjectItem {
  title: string;
  description?: string;
}

export interface ReferenceItem {
  name: string;
  phone: string;
  position: string;
}
