export type Locale = "en" | "hu";

const LANG_COOKIE = "cv_lang";

export const messages = {
  en: {
    appTitle: "CVerify",
    appSubtitle: "AI CV Evaluator",
    uploadNav: "Upload",
    menuUpload: "Upload",
    menuHistory: "History",
    menuAbout: "Home",
    language: "Language",
    english: "English",
    hungarian: "Hungarian",
    lightMode: "Light",
    darkMode: "Dark",
    uploadTitle: "Upload CV",
    uploadHelp: "Supported: PDF, DOCX, TXT. Max file size: 4MB.",
    fileLabel: "CV file (pdf, docx, txt up to 4MB)",
    uploading: "Uploading...",
    uploadFailed: "Upload failed",
    evaluateTitle: "Evaluate CV",
    cvId: "CV ID",
    startEvaluation: "Start Evaluation",
    evaluating: "Evaluating CV against rubric...",
    evaluationFailed: "Evaluation failed",
    overallScore: "Overall Score",
    categoryBreakdown: "Category Breakdown",
    strengths: "Strengths",
    issues: "Issues",
    suggestedRewrites: "Suggested Rewrites",
    historyPlaceholder: "This section is reserved for previous evaluations.",
    loadFailed: "Could not load evaluation",
    severityLow: "Low",
    severityMedium: "Medium",
    severityHigh: "High",
    categoryATS: "ATS",
    categoryImpact: "Impact",
    categoryClarity: "Clarity",
    categorySkills: "Skills",
    categoryExperience: "Experience",
    categoryFormatting: "Formatting"
  },
  hu: {
    appTitle: "CVerify",
    appSubtitle: "MI CV Ertekelo",
    uploadNav: "Feltoltes",
    menuUpload: "Feltoltes",
    menuHistory: "Elozmenyek",
    menuAbout: "Kezdolap",
    language: "Nyelv",
    english: "Angol",
    hungarian: "Magyar",
    lightMode: "Vilagos",
    darkMode: "Sotet",
    uploadTitle: "On eletrajz feltoltese",
    uploadHelp: "Tamogatott: PDF, DOCX, TXT. Maximalis meret: 4MB.",
    fileLabel: "CV fajl (pdf, docx, txt, maximum 4MB)",
    uploading: "Feltoltes...",
    uploadFailed: "A feltoltes sikertelen",
    evaluateTitle: "Oneletrajz ertekelese",
    cvId: "CV azonosito",
    startEvaluation: "Ertekeles inditasa",
    evaluating: "Oneletrajz ertekelese a kriteriumrendszer szerint...",
    evaluationFailed: "Az ertekeles sikertelen",
    overallScore: "Osszpontszam",
    categoryBreakdown: "Kategoriankenti bontas",
    strengths: "Erossegek",
    issues: "Problemak",
    suggestedRewrites: "Atfogalmazasi javaslatok",
    historyPlaceholder: "Ez a szakasz a korabbi ertekeleseknek van fenntartva.",
    loadFailed: "Az ertekeles nem toltheto be",
    severityLow: "Alacsony",
    severityMedium: "Kozepes",
    severityHigh: "Magas",
    categoryATS: "ATS",
    categoryImpact: "Hatas",
    categoryClarity: "Ertelmezhetoseg",
    categorySkills: "Keszsegek",
    categoryExperience: "Tapasztalat",
    categoryFormatting: "Formazas"
  }
} as const;

export type Messages = (typeof messages)[Locale];

export function normalizeLocale(value: string | undefined | null): Locale {
  return value === "hu" ? "hu" : "en";
}

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export const localeCookieName = LANG_COOKIE;
