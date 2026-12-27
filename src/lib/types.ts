export type Category = "salesforce" | "erp" | "etc";

export interface Period {
  /** "YYYY.MM" */
  start: string;
  /** "YYYY.MM", 진행 중이면 null */
  end: string | null;
}

export interface WorkEntry extends Period {
  company: string;
  position: string;
  role: string;
  description: string;
}

export interface Project extends Period {
  title: string;
  client: string;
  role: string;
  tech: string;
  category: Category;
}

export interface CertificationGroup {
  name: string;
  items: string[];
}

export interface EducationEntry extends Period {
  school: string;
  degree: string;
}

export interface Activity {
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  nameEn: string;
  headline: string;
  email: string;
  stats: { value: string; label: string }[];
  summary: string[];
  work: WorkEntry[];
  projects: Project[];
  certifications: CertificationGroup[];
  certificationNote: string;
  skills: string[];
  education: EducationEntry[];
  activities: Activity[];
}
