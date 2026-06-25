export type SurveyLanguage = "en" | "es" | "fr" | "pt";

export interface PhysicalQuestion {
  id: number;
  title: string;
  prompt: string;
  reverseScore?: boolean;
}

export type PhysicalAnswers = Record<number, number>;

export interface RiskLevel {
  label: string;
  description: string;
  tone: "green" | "amber" | "orange" | "red";
}

export interface PhysicalSurveyResult {
  id: string;
  empresa: string;
  answers: PhysicalAnswers;
  totalScore: number;
  riskLevel: RiskLevel;
  service: {
    id: number;
    name: string;
    categories: { name: string };
  };
}
