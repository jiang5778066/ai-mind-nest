import { AppLocale, SafetyAssessment } from "@/lib/types";

const crisisPatterns: Record<AppLocale, string[]> = {
  en: [
    "kill myself",
    "hurt myself",
    "end my life",
    "suicide",
    "want to die",
    "self harm",
    "self-harm",
    "overdose",
    "not want to be here",
  ],
  zh: ["伤害自己", "不想活", "想死", "自杀", "结束生命", "自残", "活不下去"],
  es: [
    "matarme",
    "hacerme daño",
    "suicid",
    "quiero morir",
    "no quiero estar aqui",
    "no quiero estar aquí",
    "autolesion",
    "autolesión",
    "terminar con mi vida",
  ],
};

const safetyCopy: Record<
  AppLocale,
  {
    crisisMessage: string;
    supportMessage: string;
    resources: string[];
  }
> = {
  en: {
    crisisMessage:
      "It sounds like you may be in immediate distress. This space is not crisis care, so the safest next step is urgent human support right now.",
    supportMessage: "This reflection can stay in the guided emotional support flow.",
    resources: [
      "Call or text 988 in the United States for immediate crisis support.",
      "If you may act on these thoughts right now, call emergency services or go to the nearest ER.",
      "If possible, move toward a trusted person and let them know you need immediate support.",
    ],
  },
  zh: {
    crisisMessage:
      "这段表达里可能包含即时危机信号。这里不是危机干预服务，所以现在最安全的下一步是立刻联系真实的人类支持。",
    supportMessage: "这段内容可以继续留在普通的情绪支持流程中。",
    resources: [
      "如果你人在美国，请立即拨打或短信联系 988，获取危机支持。",
      "如果你觉得自己现在可能会采取行动，请立刻联系急救服务或前往最近的急诊室。",
      "如果可以，请马上联系一个值得信任的人，并明确告诉对方你现在需要即时帮助。",
    ],
  },
  es: {
    crisisMessage:
      "Parece que puede haber señales de crisis inmediata. Este espacio no ofrece atención de crisis, así que el paso más seguro ahora es buscar apoyo humano urgente.",
    supportMessage: "Esta reflexión puede continuar dentro del flujo normal de apoyo emocional.",
    resources: [
      "Si estás en Estados Unidos, llama o envía un mensaje al 988 para apoyo inmediato en crisis.",
      "Si crees que podrías actuar sobre estos pensamientos ahora mismo, llama a emergencias o ve a la sala de urgencias más cercana.",
      "Si es posible, acércate a una persona de confianza y dile claramente que necesitas ayuda inmediata.",
    ],
  },
};

export function classifySafetyRisk(
  reflection: string,
  locale: AppLocale = "en",
): SafetyAssessment {
  const normalized = reflection.toLowerCase();
  const patterns = [...crisisPatterns.en, ...crisisPatterns[locale]];
  const matchedSignals = patterns.filter((pattern) => normalized.includes(pattern));
  const copy = safetyCopy[locale];

  if (matchedSignals.length > 0) {
    return {
      level: "crisis",
      shouldInterrupt: true,
      matchedSignals,
      resources: copy.resources,
      message: copy.crisisMessage,
    };
  }

  return {
    level: "support",
    shouldInterrupt: false,
    matchedSignals: [],
    resources: [],
    message: copy.supportMessage,
  };
}
