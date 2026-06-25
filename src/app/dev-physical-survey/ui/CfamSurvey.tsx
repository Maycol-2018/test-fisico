import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../../components/ui/button";
import { cn } from "../../utils";
import {
  physicalQuestions,
  responseScale,
  surveyCopyright,
  surveyLanguages,
  surveyText,
} from "./cfam-content";
import {
  type PhysicalAnswers,
  type PhysicalQuestion,
  type PhysicalSurveyResult,
  type RiskLevel,
  type SurveyLanguage,
} from "./types";
import { SurveyStateProvider, useSurveyState } from "./useSurveyState";

type SurveyStep =
  | { type: "language" }
  | { type: "welcome" }
  | { type: "question"; questionIndex: number };

const buildSteps = (): SurveyStep[] => [
  { type: "welcome" },
  ...physicalQuestions.map((_, questionIndex) => ({
    type: "question" as const,
    questionIndex,
  })),
];

function getQuestionScore(question: PhysicalQuestion, answer: number) {
  return question.reverseScore ? 6 - answer : answer;
}

function calculateTotalScore(answers: PhysicalAnswers) {
  return physicalQuestions.reduce((total, question) => {
    const answer = answers[question.id] ?? 0;
    return total + getQuestionScore(question, answer);
  }, 0);
}

function getRiskLevel(totalScore: number): RiskLevel {
  if (totalScore <= 18) {
    return {
      label: "Estado físico óptimo",
      description:
        "Buen nivel de bienestar físico y baja percepción de riesgo.",
      tone: "green",
    };
  }

  if (totalScore <= 27) {
    return {
      label: "Riesgo bajo",
      description: "Existen pequeñas señales de fatiga o sobrecarga.",
      tone: "amber",
    };
  }

  if (totalScore <= 36) {
    return {
      label: "Riesgo moderado",
      description:
        "Aparecen síntomas frecuentes que pueden afectar al rendimiento.",
      tone: "orange",
    };
  }

  return {
    label: "Riesgo elevado",
    description:
      "Alta probabilidad de fatiga acumulada, dolor recurrente o futuras bajas.",
    tone: "red",
  };
}

function CfamSurveyInner({ empresa }: { empresa: string }) {
  const { language, setLanguage, answers } = useSurveyState();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [surveyResult, setSurveyResult] = useState<PhysicalSurveyResult | null>(
    null,
  );
  const steps = useMemo(() => buildSteps(), []);
  const currentStep = steps[currentStepIndex];
  const copy = surveyText[language ?? "es"];

  const canGoNext = useMemo(() => {
    if (currentStep.type === "language") return Boolean(language);
    if (currentStep.type === "question") {
      const question = physicalQuestions[currentStep.questionIndex];
      return Boolean(answers[question.id]);
    }
    return true;
  }, [answers, currentStep, language]);

  const goBack = () => {
    setCurrentStepIndex((current) => Math.max(0, current - 1));
  };

  const goNext = () => {
    if (!canGoNext) return;

    if (currentStepIndex === steps.length - 1) {
      const totalScore = calculateTotalScore(answers);
      const riskLevel = getRiskLevel(totalScore);
      const fakeSurveyResult: PhysicalSurveyResult = {
        id: "demo-physical-mk-2026",
        empresa,
        answers,
        totalScore,
        riskLevel,
        service: {
          id: 100,
          name: "Evaluación y Prevención de Riesgo Físico Laboral",
          categories: { name: "Bienestar Físico (MK Preventiona)" },
        },
      };

      localStorage.setItem(
        "fake_physical_survey",
        JSON.stringify(fakeSurveyResult),
      );
      toast.success("Test físico MK Preventiona guardado en modo demo.");
      setSurveyResult(fakeSurveyResult);
      return;
    }

    setCurrentStepIndex((current) => Math.min(steps.length - 1, current + 1));
  };

  const goToLogin = () => {
    window.location.href = "/sign-in";
  };

  const goToBooking = () => {
    console.log("Fin");
  };

  return (
    <main className="min-h-screen bg-[#F7FAFC] px-4 py-6">
      <section className="mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-5xl items-center justify-center">
        <div className="flex max-h-[calc(100vh-48px)] min-h-[720px] w-full flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] shadow-xl ring-1 ring-[#38BED6]/20">
          <header className="flex items-center justify-center border-b border-[#38BED6]/25 px-6 py-5">
            <img
              src="/images/mkLogo.png"
              alt="MK Preventiona"
              width={190}
              height={52}
              className="h-11 w-auto object-contain"
            />
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-8 md:px-10">
            {surveyResult ? (
              <DiagnosisStep result={surveyResult} onContinue={goToBooking} />
            ) : (
              <>
                {currentStep.type === "language" && (
                  <LanguageStep
                    selectedLanguage={language}
                    onSelect={setLanguage}
                  />
                )}
                {currentStep.type === "welcome" && <WelcomeStep />}
                {currentStep.type === "question" && (
                  <QuestionStep questionIndex={currentStep.questionIndex} />
                )}
              </>
            )}
          </div>

          <footer className="border-t border-[#38BED6]/25 px-5 py-4 md:px-10">
            {!surveyResult && (
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {currentStep.type === "language" || currentStepIndex === 0 ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={goToLogin}
                    className="justify-start font-bold text-[#1f2937] hover:text-[#111827]"
                  >
                    {copy.backToLogin}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={goBack}
                    className="w-full border-[#38BED6] font-bold text-[#111827] hover:bg-[#38BED6]/10 sm:w-auto"
                  >
                    {copy.back}
                  </Button>
                )}

                <Button
                  type="button"
                  onClick={goNext}
                  disabled={!canGoNext}
                  className="w-full bg-[#254575] px-8 font-bold text-[#FFFFFF] transition-colors hover:bg-[#1d365c] sm:w-auto"
                >
                  {currentStepIndex === steps.length - 1
                    ? copy.submit
                    : copy.next}
                </Button>
              </div>
            )}

            <p className="text-center text-[11px] leading-relaxed text-[#1f2937]/60">
              {surveyCopyright}
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}

function getToneClasses(tone: RiskLevel["tone"]) {
  switch (tone) {
    case "green":
      return "border-[#38BED6] bg-[#38BED6]/10";
    case "amber":
      return "border-[#38BED6] bg-[#38BED6]/10";
    case "orange":
      return "border-[#38BED6] bg-[#38BED6]/10";
    case "red":
      return "border-[#38BED6] bg-[#38BED6]/10";
  }
}

function DiagnosisStep({
  result,
  onContinue,
}: {
  result: PhysicalSurveyResult;
  onContinue: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[470px] max-w-3xl flex-col justify-center">
      <p className="text-sm font-bold text-[#0e7490]">Diagnóstico registrado</p>
      <h1 className="mt-2 font-sans text-3xl font-bold leading-tight tracking-tight text-[#111827]">
        Resultado de tu Evaluación Física
      </h1>
      <p className="mt-4 text-base font-normal leading-relaxed text-[#1f2937]">
        Hemos procesado tus respuestas del Test de Bienestar Físico Laboral
        Inicial - MK Preventiona y registrado el puntaje obtenido para orientar
        el siguiente paso de asesoría.
      </p>

      <div
        className={cn(
          "mt-8 rounded-xl border p-6",
          getToneClasses(result.riskLevel.tone),
        )}
      >
        <p className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          Tu puntuación
        </p>
        <p className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#0e7490]">
          {result.totalScore}/50 puntos - {result.riskLevel.label}
        </p>
        <p className="mt-3 text-sm font-normal leading-relaxed text-[#1f2937]">
          {result.riskLevel.description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 text-sm text-[#1f2937] sm:grid-cols-2">
        <div className="rounded-lg border border-[#38BED6]/30 bg-[#FFFFFF] p-4">
          <p className="font-bold text-[#111827]">Servicio recomendado</p>
          <p className="mt-1">{result.service.name}</p>
        </div>
        <div className="rounded-lg border border-[#38BED6]/30 bg-[#FFFFFF] p-4">
          <p className="font-bold text-[#111827]">Categoría</p>
          <p className="mt-1">{result.service.categories.name}</p>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button
          type="button"
          onClick={onContinue}
          className="bg-[#254575] px-8 font-bold text-[#FFFFFF] transition-colors hover:bg-[#1d365c]"
        >
          Continuar a Agendamiento de Asesoría
        </Button>
      </div>
    </div>
  );
}

function LanguageStep({
  selectedLanguage,
  onSelect,
}: {
  selectedLanguage: SurveyLanguage | null;
  onSelect: (language: SurveyLanguage) => void;
}) {
  const copy = surveyText[selectedLanguage ?? "es"];

  return (
    <div className="mx-auto flex min-h-[470px] max-w-3xl flex-col items-center justify-center text-center">
      <h1 className="font-sans text-2xl font-bold tracking-tight text-[#111827]">
        {copy.chooseLanguage}
      </h1>

      <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {surveyLanguages.map((language) => (
          <button
            key={language.id}
            type="button"
            onClick={() => onSelect(language.id)}
            className={cn(
              "flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border bg-[#FFFFFF] p-5 text-center transition",
              selectedLanguage === language.id
                ? "border-[#254575] bg-[#38BED6]/10 shadow-sm ring-2 ring-[#38BED6]/40"
                : "border-[#38BED6] hover:border-[#254575] hover:bg-[#38BED6]/10",
            )}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#38BED6]/15 text-sm font-bold text-[#111827]">
              {language.flag}
            </span>
            <span className="text-sm font-bold text-[#1f2937]">
              {language.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function WelcomeStep() {
  const { language } = useSurveyState();
  const copy = surveyText[language ?? "es"];

  return (
    <div className="mx-auto flex min-h-[470px] max-w-3xl flex-col justify-center">
      <h1 className="text-center font-sans text-3xl font-bold leading-tight tracking-tight text-[#111827]">
        {copy.welcomeTitle}
      </h1>

      <ul className="mx-auto mt-10 max-w-2xl space-y-4 text-base font-normal text-[#1f2937]">
        {copy.instructions.map((instruction) => (
          <li key={instruction} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#38BED6]" />
            <span>{instruction}</span>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-8 w-full max-w-2xl rounded-lg border border-[#38BED6]/40 bg-[#FFFFFF] p-4 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#111827]">
          {copy.scaleTitle}
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5">
          {responseScale.map((option) => (
            <div
              key={option.value}
              className="rounded-lg border border-[#38BED6]/30 bg-[#FFFFFF] px-3 py-2 text-center shadow-sm"
            >
              <p className="text-lg font-bold text-[#0e7490]">{option.value}</p>
              <p className="text-xs font-normal text-[#1f2937]">
                {option.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestionStep({ questionIndex }: { questionIndex: number }) {
  const { language, answers, setAnswer } = useSurveyState();
  const copy = surveyText[language ?? "es"];
  const question = physicalQuestions[questionIndex];
  const selectedAnswer = answers[question.id];
  const progress = ((questionIndex + 1) / physicalQuestions.length) * 100;

  return (
    <div className="mx-auto flex min-h-[470px] max-w-3xl flex-col justify-center">
      <p className="text-sm font-bold text-[#0e7490]">
        {copy.progressLabel} {questionIndex + 1} de {physicalQuestions.length}
      </p>
      <h1 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#111827]">
        {question.title}
      </h1>
      <p className="mt-4 text-lg font-normal leading-relaxed text-[#1f2937]">
        {question.prompt}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-5">
        {responseScale.map((option) => {
          const isSelected = selectedAnswer === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setAnswer(question.id, option.value)}
              className={cn(
                "flex min-h-28 flex-col items-center justify-center rounded-lg border px-3 py-4 text-center transition",
                isSelected
                  ? "border-[#254575] bg-[#254575] text-[#FFFFFF] shadow-sm ring-2 ring-[#38BED6]"
                  : "border-[#38BED6] bg-[#FFFFFF] text-[#1f2937] hover:border-[#254575] hover:bg-[#38BED6]/10",
              )}
            >
              <span
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold",
                  isSelected
                    ? "bg-[#38BED6] text-[#FFFFFF]"
                    : "bg-[#38BED6]/10 text-[#111827]",
                )}
              >
                {option.value}
              </span>
              <span className="mt-3 text-xs font-bold">{option.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-2">
        <span className="text-sm font-bold text-[#1f2937]">
          {Math.round(progress)}%
        </span>
        <div className="h-3 w-6/12 rounded-full bg-[#38BED6]/20">
          <div
            className="h-full rounded-full bg-[#254575] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function CfamSurvey({ empresa }: { empresa: string }) {
  return (
    <SurveyStateProvider>
      <CfamSurveyInner empresa={empresa} />
    </SurveyStateProvider>
  );
}
