import { AppLocale, GuidedSession, SessionInput, ThemeSlug } from "@/lib/types";

const intensityLabels: Record<AppLocale, { high: string; mid: string; low: string }> = {
  en: { high: "very loud", mid: "present and difficult", low: "noticeable but workable" },
  zh: { high: "很强烈", mid: "明显而不好受", low: "能感觉到，但还可承受" },
  es: { high: "muy intenso", mid: "presente y difícil", low: "presente pero manejable" },
};

const guidanceByLocale: Record<
  AppLocale,
  Record<
    ThemeSlug,
    {
      grounding: { title: string; duration: string; steps: string[] };
      validation: string;
      summary: (input: SessionInput, feelingLine: string) => string;
      prompt: string;
      closingThought: string;
      nextStep: string;
    }
  >
> = {
  en: {
    "night-anxiety": {
      grounding: {
        title: "Breathing For The Next Ten Minutes",
        duration: "2 minutes",
        steps: [
          "Drop your shoulders and notice the surface underneath you.",
          "Inhale slowly for 4, exhale for 6, and repeat five times.",
          "Name one thing that can wait until tomorrow morning.",
        ],
      },
      validation:
        "Nighttime can amplify unfinished thoughts. That does not mean every thought needs your attention tonight.",
      summary: (input, feelingLine) =>
        `Tonight feels ${feelingLine}. Your reflection suggests that night makes open loops feel more urgent, especially around ${input.trigger.toLowerCase()}.`,
      prompt:
        "Write one sentence that starts with: The thought keeping me awake is trying to protect me from... Then add: The kindest thing I can do before sleep is...",
      closingThought:
        "You do not need to solve tomorrow tonight. A softer ending is enough for tonight.",
      nextStep:
        "Dim one screen, take three slower exhales, and leave one unfinished thought outside the room.",
    },
    "breakup-recovery": {
      grounding: {
        title: "Urge Surfing Before You Reach Out",
        duration: "2 minutes",
        steps: [
          "Put your phone face down and place one hand over your chest.",
          "Notice the urge to text without obeying it for the next 90 seconds.",
          "Say: I can miss this person without abandoning myself.",
        ],
      },
      validation:
        "A breakup can make your mind search for certainty and replay old moments. That does not mean you need to reopen the wound to find relief.",
      summary: (_input, feelingLine) =>
        `This relationship loss still feels ${feelingLine}. Your reflection shows an urge to revisit the relationship for relief, even though it may keep the hurt active.`,
      prompt:
        "Complete these two lines: The urge I want to act on right now is... If I do not follow that urge for the next hour, I am protecting...",
      closingThought:
        "Missing someone and choosing your own steadiness can be true at the same time.",
      nextStep:
        "Move the conversation out of reach for one hour and write one thing your future self would thank you for tonight.",
    },
  },
  zh: {
    "night-anxiety": {
      grounding: {
        title: "让今晚慢一点的呼吸练习",
        duration: "2 分钟",
        steps: [
          "把肩膀放松，先感受身体接触到的表面。",
          "缓慢吸气 4 秒，呼气 6 秒，重复 5 次。",
          "说出一件真的可以留到明早再处理的事。",
        ],
      },
      validation:
        "夜晚会把未完成的事放大，但这不代表你今晚必须把每个念头都处理完。",
      summary: (input, feelingLine) =>
        `今晚的你有些${feelingLine}。从你的表达里看，尤其围绕“${input.trigger}”时，夜里会让那些没关上的思绪突然更有压迫感。`,
      prompt:
        "写两句话：1）这个让我睡不着的念头，好像在试图保护我不去面对…… 2）今晚我能给自己的温柔做法是……",
      closingThought: "你不需要在今晚解决明天。今晚能更柔和一点，已经足够了。",
      nextStep: "把一个屏幕调暗，做三次更慢的呼气，把一个未完成的念头留到明天。",
    },
    "breakup-recovery": {
      grounding: {
        title: "在冲动联系之前，先稳住自己",
        duration: "2 分钟",
        steps: [
          "先把手机扣下，一只手放在胸口。",
          "允许“想联系”的冲动存在 90 秒，但先不执行它。",
          "对自己说：我可以想念这个人，同时也不丢下自己。",
        ],
      },
      validation:
        "失恋会让大脑不断寻找确定感、反复回放旧片段，但这不意味着你必须重新打开伤口才能缓一口气。",
      summary: (_input, feelingLine) =>
        `这段关系的失落现在仍然让你觉得${feelingLine}。你的表达里能看到一种想重新靠近这段关系来获得缓解的冲动，但那也可能让痛感继续被维持。`,
      prompt:
        "把下面两句话补完整：1）我现在最想执行的冲动是…… 2）如果接下来一小时我不顺着这个冲动走，我其实是在保护……",
      closingThought: "想念一个人，和选择照顾好自己，这两件事可以同时成立。",
      nextStep: "把那段对话先移到看不见的地方一小时，再写下一件未来的自己会感谢你今晚做到的事。",
    },
  },
  es: {
    "night-anxiety": {
      grounding: {
        title: "Respirar para bajar el volumen de la noche",
        duration: "2 minutos",
        steps: [
          "Afloja los hombros y nota la superficie que sostiene tu cuerpo.",
          "Inhala lento en 4 y exhala en 6, cinco veces.",
          "Nombra una cosa que realmente puede esperar hasta mañana.",
        ],
      },
      validation:
        "La noche puede amplificar lo que quedó abierto. Eso no significa que tengas que resolver cada pensamiento ahora.",
      summary: (input, feelingLine) =>
        `Esta noche se siente ${feelingLine}. Tu reflexión sugiere que, especialmente alrededor de ${input.trigger.toLowerCase()}, la noche vuelve más urgentes los temas que quedaron abiertos.`,
      prompt:
        "Escribe dos frases: 1) El pensamiento que no me deja dormir está intentando protegerme de... 2) La forma más amable de cuidarme antes de dormir es...",
      closingThought: "No necesitas resolver mañana esta noche. Un cierre más suave ya es suficiente por hoy.",
      nextStep:
        "Baja el brillo de una pantalla, haz tres exhalaciones más lentas y deja un pensamiento sin cerrar para mañana.",
    },
    "breakup-recovery": {
      grounding: {
        title: "Surfear el impulso antes de escribir",
        duration: "2 minutos",
        steps: [
          "Pon el teléfono boca abajo y una mano sobre el pecho.",
          "Observa el impulso de escribir sin obedecerlo durante 90 segundos.",
          "Repite: puedo extrañar a esta persona sin abandonarme a mí.",
        ],
      },
      validation:
        "Una ruptura hace que la mente busque certeza y repita escenas viejas. Eso no significa que tengas que reabrir la herida para sentir alivio.",
      summary: (_input, feelingLine) =>
        `La pérdida de esta relación todavía se siente ${feelingLine}. En tu reflexión aparece un impulso de volver a la relación para obtener alivio, aunque eso pueda mantener vivo el dolor.`,
      prompt:
        "Completa estas dos líneas: 1) El impulso que quiero seguir ahora mismo es... 2) Si no sigo ese impulso durante la próxima hora, estaré protegiendo...",
      closingThought:
        "Extrañar a alguien y elegir más estabilidad para ti pueden ser verdades al mismo tiempo.",
      nextStep:
        "Deja esa conversación fuera de tu alcance durante una hora y escribe una cosa que tu yo futuro te agradecería esta noche.",
    },
  },
};

function describeIntensity(intensity: number, locale: AppLocale) {
  const labels = intensityLabels[locale];

  if (intensity >= 5) {
    return labels.high;
  }

  if (intensity >= 3) {
    return labels.mid;
  }

  return labels.low;
}

export function buildGuidedSession(
  input: SessionInput,
  locale: AppLocale = input.locale ?? "en",
): GuidedSession {
  const copy = guidanceByLocale[locale][input.theme];
  const intensity = describeIntensity(input.intensity, locale);
  const feelingLine =
    locale === "en"
      ? `${input.feeling.toLowerCase()} and ${intensity}`
      : locale === "es"
        ? `${input.feeling} y ${intensity}`
        : `${input.feeling}，${intensity}`;

  return {
    summary: copy.summary(input, feelingLine),
    validation: copy.validation,
    prompt: copy.prompt,
    closingThought: copy.closingThought,
    grounding: copy.grounding,
    nextStep: copy.nextStep,
    tags: [
      input.theme,
      input.feeling.toLowerCase(),
      input.theme === "night-anxiety" ? "sleep-support" : "relationship-grief",
    ],
  };
}
