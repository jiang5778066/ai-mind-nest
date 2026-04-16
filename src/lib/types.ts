export type ThemeSlug = "night-anxiety" | "breakup-recovery";
export type AppLocale = "en" | "zh" | "es";

export type SafetyLevel = "support" | "crisis";

export type SessionInput = {
  theme: ThemeSlug;
  feeling: string;
  trigger: string;
  intensity: number;
  reflection: string;
  locale?: AppLocale;
};

export type SafetyAssessment = {
  level: SafetyLevel;
  shouldInterrupt: boolean;
  matchedSignals: string[];
  resources: string[];
  message: string;
};

export type GroundingExercise = {
  title: string;
  duration: string;
  steps: string[];
};

export type GuidedSession = {
  summary: string;
  validation: string;
  prompt: string;
  closingThought: string;
  grounding: GroundingExercise;
  nextStep: string;
  tags: string[];
};

export type GuidedSessionResponse =
  | {
      status: "support";
      safety: SafetyAssessment;
      session: GuidedSession;
    }
  | {
      status: "crisis";
      safety: SafetyAssessment;
    };

export type ThemeDefinition = {
  slug: ThemeSlug;
  name: string;
  eyebrow: string;
  description: string;
  summary: string;
  hero: string;
  ctaLabel: string;
  accent: "night" | "blush";
  steps: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

export type JournalEntry = {
  id: string;
  createdAt: string;
  theme: ThemeSlug;
  feeling: string;
  trigger: string;
  intensity: number;
  reflection: string;
  summary: string;
  prompt: string;
  closingThought: string;
  tags: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  body: string[];
};
