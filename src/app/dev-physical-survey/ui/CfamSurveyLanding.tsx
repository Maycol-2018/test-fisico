"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface CfamSurveyLandingProps {
  onStart: () => void;
}

export function CfamSurveyLanding({ onStart }: CfamSurveyLandingProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isNavigationLocked, setIsNavigationLocked] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStart = () => {
    if (isNavigationLocked) return;

    setIsNavigationLocked(true);
    setIsVisible(false);

    setTimeout(() => {
      onStart();
      setIsNavigationLocked(false);
    }, 500);
  };

  return (
    <div className="h-screen bg-[#FFFFFF] flex">
      <div className="w-full lg:w-2/3 flex flex-col h-full">
        <div className="h-16 px-4 flex items-center pt-8 pb-6">
          <Image
            src="/images/mkLogo.png"
            alt="MK Preventiona"
            width={180}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </div>

        <div className="flex-1 p-4 lg:p-8 flex flex-col">
          <div className="max-w-xl mx-auto w-full flex-1 flex flex-col justify-center">
            <div
              className={`transition-all duration-500 transform ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <h1 className="font-sans text-2xl font-bold tracking-tight text-[#254575] mb-4">
                Te haremos algunas preguntas sobre tu bienestar físico laboral
              </h1>
              <p className="text-sm font-normal text-[#424242] mb-8 leading-relaxed">
                Te invitamos a completar el Test de Bienestar Físico Laboral
                Inicial - MK Preventiona. Esta herramienta rápida y
                confidencial nos permitirá identificar señales de fatiga,
                sobrecarga, molestias musculoesqueléticas y percepción de riesgo
                físico durante tu jornada.
              </p>
              <p className="text-sm font-normal text-[#424242] mb-4">
                <strong>Nota importante:</strong> Responde según cómo te has
                sentido durante las últimas 4 semanas.
              </p>
              <button
                onClick={handleStart}
                disabled={isNavigationLocked}
                className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                  isNavigationLocked
                    ? "bg-[#424242]/30 text-[#424242] cursor-not-allowed"
                    : "bg-[#254575] text-[#FFFFFF] hover:bg-[#1d365c]"
                }`}
              >
                Comenzar la evaluación
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block lg:w-[44.445%] relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#254575]/85 to-[#38BED6]/45 z-10" />
        <img
          src="/landing/eventProx3.webp"
          alt="Placeholder"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
