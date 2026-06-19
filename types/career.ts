export const careerIds = [
  "data-analyst",
  "software-developer",
  "ui-ux-designer",
  "digital-marketer",
  "business-analyst",
  "product-manager",
  "content-creator",
  "sales-business-development",
  "entrepreneur",
  "cybersecurity-analyst",
] as const;

export type CareerId = (typeof careerIds)[number];

export type AssessmentCategory =
  | "Minat teknologi"
  | "Data & analisis"
  | "Kreativitas"
  | "Komunikasi"
  | "Bisnis"
  | "Problem solving"
  | "Gaya kerja"
  | "Gaya belajar";

export type QuestionOption = {
  label: string;
  value: string;
  weights: Partial<Record<CareerId, number>>;
};

export type AssessmentQuestion =
  | {
      id: string;
      type: "scale";
      category: AssessmentCategory;
      prompt: string;
      weights: Partial<Record<CareerId, number>>;
    }
  | {
      id: string;
      type: "multiple";
      category: AssessmentCategory;
      prompt: string;
      options: QuestionOption[];
    };

export type AssessmentAnswers = Record<string, number | string>;

export type CareerData = {
  id: CareerId;
  name: string;
  description: string;
  suitablePersonality: string[];
  keySkills: string[];
  tools: string[];
  roadmap3Months: string[];
  roadmap6Months: string[];
  portfolioIdeas: string[];
  jobTitleKeywords: string[];
  recommendedMajors: string[];
};

export type CareerScore = {
  id: CareerId;
  name: string;
  score: number;
  maxScore: number;
  percentage: number;
};

export type AssessmentResult = {
  answers: AssessmentAnswers;
  scores: Record<CareerId, number>;
  maxScores: Record<CareerId, number>;
  topCareers: CareerScore[];
  strengths: string[];
  weaknesses: string[];
  recommendedSkills: string[];
  report: string;
};
