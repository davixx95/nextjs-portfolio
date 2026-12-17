export interface Profile {
  name: string;
  title: string;
  /** First professional role, "YYYY-MM". Years of experience derive from it. */
  careerStart: string;
  location: string;
  workMode: string;
  availability: string;
  headline: string;
  headlineAccent: string;
  /** One sentence per line, the first starting with the title. May contain `{years}`. */
  bio: string[];
  /** Meta description; may contain `{years}`. */
  summary: string;
  languages: string[];
  languagesLabel: string;
  workAuthorization: string;
  links: {
    email: string;
    linkedin: string;
    github: string;
    repo: string;
    resume: string;
  };
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  isCurrent: boolean;
  type: string;
  highlights: string[];
  techStack: string[];
}

/** core: daily driver · working: shipped with it recently · familiar: used, not my lead */
export type SkillTier = "core" | "working" | "familiar";

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    tier: SkillTier;
  }[];
}

/** Problem → my ownership → approach → outcome. Every field is optional. */
export interface CaseStudy {
  problem?: string;
  role?: string;
  approach?: string;
  outcome?: string;
}

export interface Project {
  id: string;
  title: string;
  /** One-line summary; the case study (if any) carries the detail. */
  description: string;
  status: "active" | "completed";
  tags: string[];
  caseStudy?: CaseStudy;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Metric {
  id: string;
  label: string;
  /** Ignored when `computed` is set. */
  value: string;
  /** Value computed at render time instead of hard-coded. */
  computed?: "yearsOfExperience";
  description: string;
}

export interface HowIWork {
  intro: string;
  principles: { title: string; body: string }[];
  loop: string[];
}
