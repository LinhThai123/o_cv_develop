export type RoleId = "general" | "integration";

export type CvJob = {
  period: string;
  org: string;
  title: string;
  summary: string;
  points: string[];
};

export type CvProject = {
  name: string;
  summary: string;
  tags: string[];
  status?: string;
  kind: "project" | "product";
  slug: string;
};

export type CvContent = {
  role: RoleId;
  headline: string;
  location: string;
  fit: string;
  intro: string[];
  education: { period: string; school: string; detail: string }[];
  stats: { value: string; label: string }[];
  jobs: CvJob[];
  projects: CvProject[];
  skills: { title: string; items: string[] }[];
  languages: { name: string; detail: string }[];
};

export type WorkItem = {
  slug: string;
  title: string;
  summary: string;
  status?: string;
  tags: string[];
  body: string[];
};

export type Article = {
  slug: string;
  cover?: string | null;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  body: string[];
};

export type Service = {
  title: string;
  summary: string;
  points: string[];
};

export type Review = {
  name: string;
  role: string;
  quote: string;
};

export type LegalDoc = {
  title: string;
  paragraphs: string[];
};

export type SiteContent = {
  pitch: string;
  cv: Record<RoleId, CvContent>;
  projects: WorkItem[];
  products: WorkItem[];
  services: Service[];
  reviews: Review[];
  legal: {
    privacy: LegalDoc;
    terms: LegalDoc;
    refund: LegalDoc;
    seller: LegalDoc;
  };
};
