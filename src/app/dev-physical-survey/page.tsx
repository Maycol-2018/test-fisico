import { useSearchParams } from "react-router-dom";
import CfamSurveyWrapper from "./ui/CfamSurveyWrapper";

export default function DevPhysicalSurveyPage() {
  const [searchParams] = useSearchParams();
  const empresa = searchParams.get("empresa") ?? "";

  return <CfamSurveyWrapper empresa={empresa} />;
}