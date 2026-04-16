import { AppLocale } from "@/i18n/config";
import { BlogPost, ThemeDefinition } from "@/lib/types";

export const siteName = "AI Mind Nest";

export const siteDescription =
  "Guided emotional wellness for difficult nights and difficult moments. Private, structured, and never positioned as therapy.";

const themeDefinitionsByLocale: Record<AppLocale, ThemeDefinition[]> = {
  en: [
    {
      slug: "night-anxiety",
      name: "Night Anxiety",
      eyebrow: "For racing thoughts before sleep",
      description: "When your mind will not slow down, start with one quiet check-in.",
      summary:
        "A guided nighttime ritual for overthinking, body tension, and unfinished mental loops.",
      hero: "Private support for the hour when everything feels louder.",
      ctaLabel: "Start a night check-in",
      accent: "night",
      steps: [
        "Name what feels loud right now",
        "Follow one grounding rhythm",
        "Leave with one softer thought for tonight",
      ],
      seoTitle: "Night Anxiety Help | AI Mind Nest",
      seoDescription:
        "A private guided reflection flow for overthinking at night, sleep anxiety, and racing thoughts before bed.",
      keywords: ["night anxiety help", "overthinking at night", "sleep anxiety support"],
    },
    {
      slug: "breakup-recovery",
      name: "Breakup Recovery",
      eyebrow: "For rumination, longing, and urge spirals",
      description:
        "When you keep replaying the same relationship, give your thoughts somewhere to land.",
      summary:
        "A structured reflection ritual for heartbreak, grief, and the urge to reach back out.",
      hero: "Steadier support when your thoughts keep circling the same person.",
      ctaLabel: "Start a breakup check-in",
      accent: "blush",
      steps: [
        "Notice what you are reaching for",
        "Interrupt one emotional loop gently",
        "Leave with one act of self-respect",
      ],
      seoTitle: "Breakup Recovery Support | AI Mind Nest",
      seoDescription:
        "Guided journaling and emotional support for breakup rumination, heartbreak, and relationship grief.",
      keywords: [
        "breakup journal prompts",
        "how to process a breakup",
        "emotional support after breakup",
      ],
    },
  ],
  zh: [
    {
      slug: "night-anxiety",
      name: "夜间焦虑",
      eyebrow: "适合睡前反刍和脑内停不下来",
      description: "当你的脑子停不下来时，从一次安静的梳理开始。",
      summary: "面向夜间反刍、身体紧绷和睡前思绪过载的引导式夜间流程。",
      hero: "为一切在夜里都变得更响的那个时刻，提供私密支持。",
      ctaLabel: "开始夜间梳理",
      accent: "night",
      steps: ["先命名现在最响的感受", "跟随一个让身体慢下来的节奏", "带着更柔和的念头结束今晚"],
      seoTitle: "夜间焦虑支持 | AI Mind Nest",
      seoDescription: "面向夜间反刍、睡前焦虑和脑内停不下来的引导式情绪梳理。",
      keywords: ["night anxiety help", "overthinking at night", "sleep anxiety support"],
    },
    {
      slug: "breakup-recovery",
      name: "失恋恢复",
      eyebrow: "适合反复想起前任、放不下和冲动联系",
      description: "当你一直在回放同一段关系时，给这些念头一个落脚点。",
      summary: "面向心碎、关系失落和联系冲动的结构化反思流程。",
      hero: "当你的念头一直绕着同一个人打转时，给你更稳一点的支持。",
      ctaLabel: "开始失恋梳理",
      accent: "blush",
      steps: ["看见你现在最想抓住什么", "温和打断一条情绪回路", "带着一个自我尊重的动作离开"],
      seoTitle: "失恋恢复支持 | AI Mind Nest",
      seoDescription: "为失恋后的反刍、心碎和关系失落提供引导式记录与情绪支持。",
      keywords: ["breakup journal prompts", "how to process a breakup", "emotional support after breakup"],
    },
  ],
  es: [
    {
      slug: "night-anxiety",
      name: "Ansiedad nocturna",
      eyebrow: "Para pensamientos acelerados antes de dormir",
      description: "Cuando tu mente no se detiene, empieza con un check-in tranquilo.",
      summary:
        "Un ritual nocturno guiado para sobrepensar, tensión corporal y bucles mentales antes de dormir.",
      hero: "Apoyo privado para la hora en que todo se siente más fuerte.",
      ctaLabel: "Empezar check-in nocturno",
      accent: "night",
      steps: [
        "Nombra lo que se siente más fuerte ahora",
        "Sigue un ritmo de grounding",
        "Sal con un pensamiento más suave para esta noche",
      ],
      seoTitle: "Ayuda para ansiedad nocturna | AI Mind Nest",
      seoDescription:
        "Un flujo privado de reflexión guiada para sobrepensar de noche, ansiedad al dormir y pensamientos acelerados antes de acostarte.",
      keywords: ["night anxiety help", "overthinking at night", "sleep anxiety support"],
    },
    {
      slug: "breakup-recovery",
      name: "Recuperación de ruptura",
      eyebrow: "Para rumiación, añoranza e impulsos de volver",
      description: "Cuando sigues repitiendo la misma relación, dale un lugar a tus pensamientos.",
      summary:
        "Un ritual estructurado de reflexión para duelo, desamor y el impulso de volver a escribir.",
      hero: "Apoyo más estable cuando tus pensamientos siguen girando alrededor de la misma persona.",
      ctaLabel: "Empezar check-in de ruptura",
      accent: "blush",
      steps: [
        "Observa qué estás intentando recuperar",
        "Interrumpe un bucle emocional con suavidad",
        "Sal con un acto de autorrespeto",
      ],
      seoTitle: "Apoyo para recuperación de ruptura | AI Mind Nest",
      seoDescription:
        "Journaling guiado y apoyo emocional para rumiación post-ruptura, desamor y duelo relacional.",
      keywords: ["breakup journal prompts", "how to process a breakup", "emotional support after breakup"],
    },
  ],
};

const blogPostsByLocale: Record<AppLocale, BlogPost[]> = {
  en: [
    {
      slug: "how-to-calm-overthinking-at-night",
      title: "How To Calm Overthinking At Night Without Forcing Sleep",
      description:
        "A gentle nighttime reset for when your mind keeps opening every unfinished loop.",
      category: "Night Anxiety",
      readTime: "5 min read",
      publishedAt: "2026-04-15",
      body: [
        "Overthinking at night is often less about logic and more about timing. When the room goes quiet, your nervous system suddenly has space to replay everything you postponed during the day.",
        "The goal is not to win an argument with your mind. The goal is to reduce urgency. Name the thought, lower the body tension, and leave one problem for tomorrow on purpose.",
        "A useful ritual is short: notice the loudest thought, take five slower exhales, and write one sentence about what can wait until morning.",
      ],
    },
    {
      slug: "breakup-journal-prompts-when-you-want-to-text-your-ex",
      title: "Breakup Journal Prompts For The Moment You Want To Text Your Ex",
      description:
        "Questions that help you slow the urge down without shaming what you still feel.",
      category: "Breakup Recovery",
      readTime: "4 min read",
      publishedAt: "2026-04-15",
      body: [
        "The urge to text an ex is usually asking for relief, not necessarily reconnection. Journaling can create a small pause between the feeling and the action.",
        "Try prompts that separate longing from action: What am I hoping this message would make me feel? What feeling do I want relief from right now? What would support me for the next hour without reopening this bond?",
        "The aim is not to stop caring overnight. It is to keep your next decision aligned with your own steadiness.",
      ],
    },
    {
      slug: "private-emotional-support-vs-therapy",
      title: "Private Emotional Support Vs Therapy: What This Kind Of Tool Is Actually For",
      description:
        "Why structured reflection tools can help, and where their boundaries need to stay clear.",
      category: "Wellness",
      readTime: "6 min read",
      publishedAt: "2026-04-15",
      body: [
        "A reflection tool can help you slow down, label a feeling, and leave with one calmer next step. It should not claim to diagnose, treat, or replace a licensed therapist.",
        "Good emotional wellness products are honest about limits. They support journaling, check-ins, grounding, and pattern awareness. They do not pretend to manage crisis care or clinical complexity.",
        "That boundary is not a weakness. It is what makes the product more trustworthy.",
      ],
    },
  ],
  zh: [
    {
      slug: "how-to-calm-overthinking-at-night",
      title: '夜里反复想太多时，怎么温和地慢下来',
      description: "给夜间反刍的一次安静重启，不靠强迫自己马上睡着。",
      category: "夜间焦虑",
      readTime: "5 分钟阅读",
      publishedAt: "2026-04-15",
      body: [
        "夜里想太多，往往不是因为你不理性，而是因为时间点不对。房间一安静下来，白天被你推后的事就会一起回到脑子里。",
        "目标不是和大脑辩论输赢，而是先把那种急迫感降下来。先命名念头，放松身体，再有意识地把一个问题留到明天。",
        "一个有用的小流程可以很短：看见现在最响的念头，做五次更慢的呼气，再写下一句“这件事明早再处理也来得及”。",
      ],
    },
    {
      slug: "breakup-journal-prompts-when-you-want-to-text-your-ex",
      title: "当你很想联系前任时，可以写下的失恋引导问题",
      description: "这些问题能帮你把冲动慢下来，而不是否定你还在意的部分。",
      category: "失恋恢复",
      readTime: "4 分钟阅读",
      publishedAt: "2026-04-15",
      body: [
        "想联系前任，通常是在向“缓解”靠近，不一定真的是想重新开始。写下来可以在情绪和行动之间留出一点空间。",
        "可以试试把“想念”和“行动”拆开：我希望这条消息让我感觉到什么？我现在真正想缓解的是什么？接下来一小时，什么支持方式能帮我，而不是重新打开这段关系？",
        "目的不是一夜之间不再在意，而是让你的下一步更贴近你想成为的自己。",
      ],
    },
    {
      slug: "private-emotional-support-vs-therapy",
      title: "私密情绪支持和治疗有什么不同？这类工具真正适合做什么",
      description: "为什么结构化反思工具会有帮助，以及它们为什么必须保持边界清楚。",
      category: "情绪支持",
      readTime: "6 分钟阅读",
      publishedAt: "2026-04-15",
      body: [
        "一个反思工具可以帮你慢下来、命名感受，并带着一个更稳的下一步离开。但它不应该声称自己能诊断、治疗或替代持证咨询师。",
        "好的情绪支持产品会对自己的边界诚实。它们可以支持记录、情绪梳理、身体落地和模式觉察，但不会假装自己能处理危机和临床复杂度。",
        "这条边界不是缺点，而是产品更值得信任的原因。",
      ],
    },
  ],
  es: [
    {
      slug: "how-to-calm-overthinking-at-night",
      title: "Cómo calmar el exceso de pensamientos por la noche sin forzarte a dormir",
      description:
        "Un pequeño reinicio nocturno para cuando tu mente sigue abriendo cada asunto pendiente.",
      category: "Ansiedad nocturna",
      readTime: "5 min de lectura",
      publishedAt: "2026-04-15",
      body: [
        "Pensar demasiado por la noche suele tener menos que ver con la lógica y más con el momento del día. Cuando todo se queda en silencio, tu sistema nervioso vuelve sobre lo que pospusiste.",
        "La meta no es ganarle una discusión a tu mente. La meta es bajar la urgencia. Nombra el pensamiento, reduce la tensión del cuerpo y deja a propósito un problema para mañana.",
        "Un ritual útil puede ser corto: nota el pensamiento más ruidoso, haz cinco exhalaciones lentas y escribe una frase sobre lo que sí puede esperar hasta la mañana.",
      ],
    },
    {
      slug: "breakup-journal-prompts-when-you-want-to-text-your-ex",
      title: "Prompts de journaling para cuando quieres escribirle a tu ex",
      description:
        "Preguntas que te ayudan a bajar el impulso sin avergonzar lo que todavía sientes.",
      category: "Recuperación de ruptura",
      readTime: "4 min de lectura",
      publishedAt: "2026-04-15",
      body: [
        "El impulso de escribirle a una ex pareja casi siempre está pidiendo alivio, no necesariamente reconexión. Escribir puede crear una pequeña pausa entre la emoción y la acción.",
        "Prueba prompts que separen el anhelo de la conducta: ¿Qué espero sentir si envío este mensaje? ¿De qué sensación quiero aliviarme ahora mismo? ¿Qué podría sostenerme durante la próxima hora sin reabrir este vínculo?",
        "La idea no es dejar de sentir de un día para otro. Es mantener tu próxima decisión alineada con más estabilidad propia.",
      ],
    },
    {
      slug: "private-emotional-support-vs-therapy",
      title: "Apoyo emocional privado vs terapia: para qué sirve realmente esta clase de herramienta",
      description:
        "Por qué las herramientas de reflexión estructurada pueden ayudar y por qué sus límites deben mantenerse claros.",
      category: "Bienestar",
      readTime: "6 min de lectura",
      publishedAt: "2026-04-15",
      body: [
        "Una herramienta de reflexión puede ayudarte a bajar el ritmo, nombrar una emoción y salir con un siguiente paso más calmado. No debería decir que diagnostica, trata o sustituye a una terapeuta licenciada.",
        "Los buenos productos de bienestar emocional son honestos sobre sus límites. Apoyan el journaling, los check-ins, el grounding y la observación de patrones. No fingen manejar crisis ni complejidad clínica.",
        "Ese límite no es una debilidad. Es lo que vuelve el producto más confiable.",
      ],
    },
  ],
};

const freemiumFeaturesByLocale: Record<AppLocale, string[]> = {
  en: [
    "Anonymous first session",
    "Two guided theme flows",
    "Limited private reflections each week",
    "Local device journal history",
  ],
  zh: ["匿名首次体验", "两个引导式主题流程", "每周有限的私密反思次数", "设备本地保存的记录历史"],
  es: [
    "Primera sesión anónima",
    "Dos flujos guiados por tema",
    "Reflexiones privadas limitadas cada semana",
    "Historial del diario en este dispositivo",
  ],
};

const premiumFeaturesByLocale: Record<AppLocale, string[]> = {
  en: [
    "Unlimited guided sessions",
    "Weekly emotional recap",
    "Full reflection history and pattern tags",
    "Deeper theme-specific prompts",
  ],
  zh: ["无限引导式梳理", "每周情绪总结", "完整反思历史和模式标签", "更深入的主题引导问题"],
  es: [
    "Sesiones guiadas ilimitadas",
    "Resumen emocional semanal",
    "Historial completo y etiquetas de patrones",
    "Prompts más profundos por tema",
  ],
};

export const blogPosts = blogPostsByLocale.en;

export const freemiumFeatures = freemiumFeaturesByLocale.en;

export const premiumFeatures = premiumFeaturesByLocale.en;

export function getThemeDefinitions(locale: AppLocale = "en") {
  return themeDefinitionsByLocale[locale];
}

export function getThemeDefinition(slug: string, locale: AppLocale = "en") {
  return getThemeDefinitions(locale).find((theme) => theme.slug === slug);
}

export function getBlogPosts(locale: AppLocale = "en") {
  return blogPostsByLocale[locale];
}

export function getBlogPost(slug: string, locale: AppLocale = "en") {
  return getBlogPosts(locale).find((post) => post.slug === slug);
}

export function getFreemiumFeatures(locale: AppLocale = "en") {
  return freemiumFeaturesByLocale[locale];
}

export function getPremiumFeatures(locale: AppLocale = "en") {
  return premiumFeaturesByLocale[locale];
}
