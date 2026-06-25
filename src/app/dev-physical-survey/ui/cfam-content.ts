import { type PhysicalQuestion, type SurveyLanguage } from "./types";

const surveyTextBase = {
  chooseLanguage: "",
  backToLogin: "",
  back: "",
  next: "",
  submit: "",
  welcomeTitle: "",
  instructions: [] as string[],
  scaleTitle: "",
  progressLabel: "",
};

export const surveyLanguages: Array<{
  id: SurveyLanguage;
  label: string;
  flag: string;
}> = [
  { id: "en", label: "English", flag: "GB" },
  { id: "es", label: "Español", flag: "ES" },
  { id: "fr", label: "Français", flag: "FR" },
  { id: "pt", label: "Português", flag: "PT" },
];

export const responseScale = [
  { value: 1, label: "Nunca" },
  { value: 2, label: "Rara vez" },
  { value: 3, label: "Algunas veces" },
  { value: 4, label: "Frecuentemente" },
  { value: 5, label: "Siempre" },
];

export const physicalQuestions: PhysicalQuestion[] = [
  {
    id: 1,
    title: "Molestias musculoesqueléticas",
    prompt:
      "Durante tu jornada laboral, he sentido molestias o dolor en zonas como cuello, espalda, hombros, muñecas o piernas.",
  },
  {
    id: 2,
    title: "Fatiga física al finalizar la jornada",
    prompt:
      "Al terminar mi jornada laboral, noto una sensación de cansancio físico superior a la que considero normal.",
  },
  {
    id: 3,
    title: "Rigidez o sensación de sobrecarga",
    prompt:
      "Durante el día siento rigidez muscular, tensión o sensación de sobrecarga en alguna parte de mi cuerpo.",
  },
  {
    id: 4,
    title: "Recuperación entre jornadas",
    prompt:
      "Me recupero físicamente de forma adecuada entre una jornada laboral y la siguiente.",
    reverseScore: true,
  },
  {
    id: 5,
    title: "Limitación funcional",
    prompt:
      "Las molestias físicas afectan a mi capacidad para trabajar con normalidad o mantener mi rendimiento habitual.",
  },
  {
    id: 6,
    title: "Movilidad y libertad de movimiento",
    prompt:
      "Siento que mi cuerpo tiene buena movilidad y libertad de movimiento durante mi jornada laboral.",
    reverseScore: true,
  },
  {
    id: 7,
    title: "Influencia del trabajo en mi estado físico",
    prompt:
      "Considero que mi puesto de trabajo está afectando negativamente a mi estado físico general.",
  },
  {
    id: 8,
    title: "Nivel de activación física diaria",
    prompt:
      "Durante mi jornada laboral paso demasiado tiempo en posiciones mantenidas (sentado, de pie o realizando movimientos repetitivos) sin realizar pausas activas.",
  },
  {
    id: 9,
    title: "Energía física durante la jornada",
    prompt:
      "Mantengo un buen nivel de energía física durante toda mi jornada laboral.",
    reverseScore: true,
  },
  {
    id: 10,
    title: "Confianza en mi condición física",
    prompt:
      "Me siento físicamente preparado/a para afrontar las exigencias físicas de mi puesto de trabajo sin molestias ni limitaciones.",
    reverseScore: true,
  },
];

export const surveyCopyright =
  "Test de Bienestar Físico Laboral Inicial - MK Preventiona. Queda estrictamente prohibida cualquier reproducción, distribución o uso no autorizado...";

export const surveyText = {
  es: {
    chooseLanguage: "Por favor, elige un idioma:",
    backToLogin: "← Volver al inicio de sesión",
    back: "Atrás",
    next: "Siguiente →",
    submit: "Enviar →",
    welcomeTitle:
      "Bienvenido al Test de Bienestar Físico Laboral Inicial - MK Preventiona",
    instructions: [
      "Responde según cómo te has sentido durante las últimas 4 semanas.",
      "Cada pregunta utiliza una escala del 1 al 5.",
      "No hay respuestas correctas o incorrectas: elige la opción que mejor refleje tu experiencia.",
      "Sólo puedes pasar a la siguiente pregunta cuando hayas seleccionado una respuesta.",
    ],
    scaleTitle: "Escala de respuesta",
    progressLabel: "Pregunta",
  },
  en: {
    chooseLanguage: "Please choose a language:",
    backToLogin: "← Back to login",
    back: "Back",
    next: "Next →",
    submit: "Submit →",
    welcomeTitle:
      "Welcome to the Initial Workplace Physical Wellbeing Test - MK Preventiona",
    instructions: [
      "Answer according to how you have felt during the last 4 weeks.",
      "Each question uses a scale from 1 to 5.",
      "There are no right or wrong answers: choose the option that best reflects your experience.",
      "You can only continue once you have selected an answer.",
    ],
    scaleTitle: "Response scale",
    progressLabel: "Question",
  },
  fr: {
    chooseLanguage: "Veuillez choisir une langue :",
    backToLogin: "← Retour à la connexion",
    back: "Retour",
    next: "Suivant →",
    submit: "Envoyer →",
    welcomeTitle:
      "Bienvenue au test initial de bien-être physique au travail - MK Preventiona",
    instructions: [
      "Répondez selon ce que vous avez ressenti au cours des 4 dernières semaines.",
      "Chaque question utilise une échelle de 1 à 5.",
      "Il n'y a pas de bonnes ou de mauvaises réponses : choisissez l'option qui reflète le mieux votre expérience.",
      "Vous ne pouvez continuer qu'après avoir sélectionné une réponse.",
    ],
    scaleTitle: "Échelle de réponse",
    progressLabel: "Question",
  },
  pt: {
    chooseLanguage: "Por favor, escolha um idioma:",
    backToLogin: "← Voltar ao login",
    back: "Voltar",
    next: "Seguinte →",
    submit: "Enviar →",
    welcomeTitle:
      "Bem-vindo ao Teste Inicial de Bem-estar Físico Laboral - MK Preventiona",
    instructions: [
      "Responda de acordo com como você se sentiu durante as últimas 4 semanas.",
      "Cada pergunta usa uma escala de 1 a 5.",
      "Não há respostas certas ou erradas: escolha a opção que melhor reflita sua experiência.",
      "Você só pode continuar depois de selecionar uma resposta.",
    ],
    scaleTitle: "Escala de resposta",
    progressLabel: "Pergunta",
  },
} satisfies Record<SurveyLanguage, typeof surveyTextBase>;
