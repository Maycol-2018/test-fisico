import CfamSurveyWrapper from "./ui/CfamSurveyWrapper";

export default function DevPhysicalSurveyPage({
  searchParams,
}: {
  searchParams?: {
    empresa?: string;
  };
}) {
  return <CfamSurveyWrapper empresa={searchParams?.empresa ?? ""} />;
}
