"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { type PhysicalAnswers, type SurveyLanguage } from "./types";

interface SurveyState {
  language: SurveyLanguage | null;
  answers: PhysicalAnswers;
  setLanguage: (language: SurveyLanguage) => void;
  setAnswer: (questionId: number, value: number) => void;
  resetSurvey: () => void;
}

const SurveyStateContext = createContext<SurveyState | null>(null);

export function SurveyStateProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SurveyLanguage | null>(null);
  const [answers, setAnswers] = useState<PhysicalAnswers>({});

  const value = useMemo<SurveyState>(
    () => ({
      language,
      answers,
      setLanguage,
      setAnswer: (questionId, value) => {
        setAnswers((current) => ({
          ...current,
          [questionId]: value,
        }));
      },
      resetSurvey: () => {
        setLanguage(null);
        setAnswers({});
      },
    }),
    [answers, language]
  );

  return (
    <SurveyStateContext.Provider value={value}>
      {children}
    </SurveyStateContext.Provider>
  );
}

export function useSurveyState() {
  const context = useContext(SurveyStateContext);

  if (!context) {
    throw new Error("useSurveyState must be used within SurveyStateProvider");
  }

  return context;
}
