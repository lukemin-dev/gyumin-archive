export interface Profile {
  name: string;
  nameEn: string;
  bio: string[];
  email: string;
  github: string;
  portfolioRepo?: string;
  image?: string;
  education: {
    school: string;
    major: string;
    period: string;
    gpa: string;
  };
  awards: string[];
  languages: Array<{ name: string; description: string }>;
}

export interface Project {
  slug: string;
  title: string;
  /** 어디서 한 일인지. 예: "금호타이어 인턴", "개인 프로젝트" */
  org: string;
  period: string;
  /** 카드와 상세 페이지 맨 위에 보이는 소개 */
  summary: string;
  role?: string;
  tech: string[];
  background: string;
  work: string[];
  process: string[];
  result: string;
  regret?: string;
  privateCode?: boolean;
  githubUrl?: string;
  links?: Array<{ label: string; href: string }>;
}

export interface Experience {
  company: string;
  title: string;
  period: string;
  items: string[];
  tech: string[];
}

export interface Activity {
  title: string;
  period: string;
  description: string;
}

export interface Note {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  content: string;
  relatedProject?: {
    slug: string;
    title: string;
  };
}
