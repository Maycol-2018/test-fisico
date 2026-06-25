import { ForestSurveyDto } from "@/app/dashboard/(unframed)/survey/_domain/ForestWellebeing.dto";

export const transformScore = (score?: string): number => {
  const numericScore = score !== undefined ? parseFloat(score) : NaN;
  if (isNaN(numericScore)) return 0;
  if (numericScore >= 0 && numericScore <= 1) return 1;
  if (numericScore >= 2 && numericScore <= 3) return 2;
  return 3;
};

export const transformToForestSurvey = (
    input: CreateWellBeingSurveyString
  ): ForestSurveyDto => {
    return {
      intellectual_learning_opportunities: transformScore(input.intellectual_learning_opportunities),
      intellectual_stress_management: transformScore(input.intellectual_stress_management),
      intellectual_stress_management_ability: transformScore(input.intellectual_stress_management_ability),
      intellectual_daily_motivation: transformScore(input.intellectual_daily_motivation),
      intellectual_problem_solving: transformScore(input.intellectual_problem_solving),
  
      laboral_job_satisfaction: transformScore(input.laboral_job_satisfaction),
      laboral_work_life_balance: transformScore(input.laboral_work_life_balance),
      laboral_work_stress: transformScore(input.laboral_work_stress),
  
      physical_activity_frequency: transformScore(input.physical_activity_frequency),
      physical_nutrition_habits: transformScore(input.physical_nutrition_habits),
      physical_sleep_quality: transformScore(input.physical_sleep_quality),
      physical_sleep_quality_time: transformScore(input.physical_sleep_quality_time),
  
      social_relationship_satisfaction: transformScore(input.social_relationship_satisfaction),
      social_activity_participation: transformScore(input.social_activity_participation),
      social_communication_skills: transformScore(input.social_communication_skills),
  
      financial_security: transformScore(input.financial_security),
      financial_emergency_fund: transformScore(input.financial_emergency_fund),
      financial_wellbeing_impact: transformScore(input.financial_wellbeing_impact),
  
      spiritual_life_purpose: transformScore(input.spiritual_life_purpose),
      spiritual_introspection_practice: transformScore(input.spiritual_introspection_practice),
      spiritual_life_goals: transformScore(input.spiritual_life_goals),
  
      grief_emotion_frequency: transformScore(input.grief_emotion_frequency),
      grief_impact_on_daily_activities: transformScore(input.grief_impact_on_daily_activities),
  
      addiction_frequency: transformScore(input.addiction_frequency),
      addiction_support_effectiveness: transformScore(input.addiction_support_effectiveness),
  
      couple_communication_satisfaction: transformScore(input.couple_communication_satisfaction),
      couple_conflict_resolution_frequency: transformScore(input.couple_conflict_resolution_frequency),
    };
    //Coment
  };
  