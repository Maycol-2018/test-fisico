"use client";

import { useState } from "react";
import CfamSurvey from "./CfamSurvey";
import { CfamSurveyLanding } from "./CfamSurveyLanding";

export default function CfamSurveyWrapper({ empresa }: { empresa: string }) {
  const [showSurvey, setShowSurvey] = useState(false);

  return (
    <div className="relative">
      {showSurvey ? (
        <CfamSurvey empresa={empresa} />
      ) : (
        <CfamSurveyLanding onStart={() => setShowSurvey(true)} />
      )}
    </div>
  );
}
