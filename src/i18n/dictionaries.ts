import { AppLocale } from "@/i18n/config";
import { ThemeSlug } from "@/lib/types";

type Dictionary = {
  nav: {
    discover: string;
    nightAnxiety: string;
    breakupRecovery: string;
    blog: string;
    pricing: string;
    safety: string;
    signIn: string;
    signOut: string;
    startCheckIn: string;
  };
  footer: {
    tagline: string;
    app: string;
    journal: string;
    pricing: string;
    safety: string;
    blog: string;
  };
  home: {
    eyebrow: string;
    title: string;
    description: string;
    startCta: string;
    exploreCta: string;
    pills: string[];
    chooseTitle: string;
    chooseDescription: string;
    ritualTitle: string;
    ritualDescription: string;
    ritualSteps: { title: string; description: string }[];
    privacyTitle: string;
    privacyItems: string[];
    journalTitle: string;
    journalItems: string[];
    pricingTitle: string;
    pricingDescription: string;
    seoTitle: string;
    seoSectionTitle: string;
    seoSectionDescription: string;
  };
  discover: {
    eyebrow: string;
    title: string;
    description: string;
    categories: string[];
    sectionTitle: string;
    sectionDescription: string;
    whyTitle: string;
    whyItems: string[];
    openTheme: string;
    comingSoonLabel: string;
    cards: Array<{
      title: string;
      description: string;
      tag: string;
      href?: string;
      comingSoon?: boolean;
    }>;
  };
  app: {
    eyebrow: string;
    title: string;
    themeLabel: string;
    feelingLabel: string;
    triggerLabel: string;
    intensityLabel: string;
    reflectionLabel: string;
    startButton: string;
    pendingButton: string;
    beginPrivately: string;
    flowDescription: string;
    yourSession: string;
    emptySession: string;
    crisisTitle: string;
    openSafety: string;
    summaryLabel: string;
    groundingLabel: string;
    promptLabel: string;
    nextStepLabel: string;
    saveButton: string;
    openJournal: string;
    premiumNote: string;
    savedLocal: string;
    savedCloud: string;
    savedFallback: string;
    reflectionPlaceholder: string;
    themeOptions: Array<{ label: string; value: ThemeSlug }>;
    feelingOptions: string[];
    triggerExamples: Record<ThemeSlug, string[]>;
  };
  journal: {
    eyebrow: string;
    overviewTitle: string;
    authDescription: string;
    anonDescription: string;
    recentSessions: string;
    noEntries: string;
    savedEntries: string;
    averageIntensity: string;
    primaryTheme: string;
    noValue: string;
  };
  auth: {
    eyebrow: string;
    title: string;
    description: string;
    emailLabel: string;
    sendLink: string;
    sending: string;
    missingConfig: string;
    sent: string;
  };
  pricing: {
    eyebrow: string;
    freeTitle: string;
    freeDescription: string;
    premiumTitle: string;
    premiumDescription: string;
    checkoutReady: string;
    checkoutMissing: string;
    startFree: string;
    monthlySuffix: string;
  };
  blog: {
    pageEyebrow: string;
    pageTitle: string;
    pageDescription: string;
    detailCta: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  preview: {
    eyebrow: string;
    title: string;
    labels: string[];
    steps: Array<{ title: string; description: string }>;
    footer: string;
  };
  themeLanding: {
    ritualLabel: string;
    benefitTitle: string;
    benefitDescription: string;
    benefitItems: string[];
    safetyCta: string;
  };
  safety: {
    eyebrow: string;
    title: string;
    boundaries: string[];
    returnCta: string;
    dangerTitle: string;
    resources: string[];
    metaTitle: string;
    metaDescription: string;
  };
};

const dictionaries: Record<AppLocale, Dictionary> = {
  en: {
    nav: {
      discover: "Discover",
      nightAnxiety: "Night Anxiety",
      breakupRecovery: "Breakup Recovery",
      blog: "Blog",
      pricing: "Pricing",
      safety: "Safety",
      signIn: "Sign in",
      signOut: "Sign out",
      startCheckIn: "Start a check-in",
    },
    footer: {
      tagline:
        "Emotional support and guided reflection for difficult nights and difficult moments. Not therapy, not medical advice, and not crisis care.",
      app: "App",
      journal: "Journal",
      pricing: "Pricing",
      safety: "Safety",
      blog: "Blog",
    },
    home: {
      eyebrow: "Emotional wellness for difficult nights and difficult moments",
      title: "A private place to process difficult emotions.",
      description:
        "Guided reflection for difficult nights and difficult moments. Private, structured, and available whenever you need a little clarity.",
      startCta: "Start a private check-in",
      exploreCta: "Explore themes",
      pills: ["Anonymous-friendly", "Guided journaling", "Not therapy or crisis care"],
      chooseTitle: "Choose the moment you need support for",
      chooseDescription:
        "The product starts as a calm wellness hub with focused entry points instead of a role marketplace.",
      ritualTitle: "A ritual, not a chatbot",
      ritualDescription:
        "The first version is designed around small emotional rituals: one feeling, one grounded step, one reflection, one clearer next move.",
      ritualSteps: [
        {
          title: "Name what you’re feeling",
          description: "Start with one precise emotion instead of one giant fog.",
        },
        {
          title: "Follow one gentle prompt",
          description: "A short check-in designed to reduce urgency, not increase spiraling.",
        },
        {
          title: "Leave with one clear next thought",
          description:
            "One grounding step and one closing reflection you can actually carry into the next hour.",
        },
      ],
      privacyTitle: "Quiet by design",
      privacyItems: [
        "Anonymous-first entry so users can begin before creating an account.",
        "Gentle, non-clinical language that never impersonates a therapist.",
        "Automatic interruption and crisis guidance if high-risk language appears.",
      ],
      journalTitle: "A record of how your inner weather changes",
      journalItems: [
        "Save reflections privately and revisit summaries later.",
        "Use tags and recurring themes to notice what keeps showing up.",
        "Premium unlocks deeper history, weekly recaps, and richer guided prompts.",
      ],
      pricingTitle: "Start gently, deepen if it helps",
      pricingDescription:
        "Begin privately for free. Upgrade only if you want more sessions, longer history, and a steadier reflection rhythm.",
      seoTitle: "A private place to process difficult emotions",
      seoSectionTitle: "Read a little before you begin",
      seoSectionDescription:
        "Explore calm, practical writing about night anxiety, heartbreak, and emotional reflection before deciding whether this tool fits.",
    },
    discover: {
      eyebrow: "Themes and gentle entry points",
      title: "Explore support by moment, not by persona.",
      description:
        "This discovery layer is built for emotional wellness. Instead of browsing fantasy companions, users browse real moments they need help with.",
      categories: [
        "Difficult nights",
        "Heartbreak",
        "Work stress",
        "Loneliness",
        "Focus recovery",
        "Expat emotions",
      ],
      sectionTitle: "Featured themes",
      sectionDescription:
        "Lead with concrete emotional situations, then deepen into rituals, prompts, and journaling history.",
      whyTitle: "Why this works better",
      whyItems: [
        "Users browse real emotional situations, not abstract AI personalities.",
        "Every card can lead into a clear ritual, journal prompt, and future recurring practice.",
        "This structure is much easier to localize for SEO, paid traffic, and multi-language growth.",
      ],
      openTheme: "Open theme",
      comingSoonLabel: "Coming soon",
      cards: [
        {
          title: "Night Anxiety",
          description:
            "A calmer way into sleep when your thoughts get louder after dark.",
          tag: "Live",
          href: "/night-anxiety",
        },
        {
          title: "Breakup Recovery",
          description:
            "Structured reflection for grief, urge spirals, and relationship rumination.",
          tag: "Live",
          href: "/breakup-recovery",
        },
        {
          title: "Burnout Reset",
          description: "A future path for emotional fatigue, dread, and work overload.",
          tag: "Soon",
          comingSoon: true,
        },
        {
          title: "Lonely Evenings",
          description: "A future path for quiet isolation and end-of-day emptiness.",
          tag: "Soon",
          comingSoon: true,
        },
      ],
    },
    app: {
      eyebrow: "Guided session",
      title: "A guided check-in in a few minutes.",
      themeLabel: "Pick your theme",
      feelingLabel: "How does it feel?",
      triggerLabel: "What is pulling at you most?",
      intensityLabel: "How intense is it right now?",
      reflectionLabel: "Put it into your own words",
      startButton: "Start a private check-in",
      pendingButton: "Guiding your check-in",
      beginPrivately: "Begin privately",
      flowDescription:
        "This flow is designed for non-crisis emotional support. If you enter crisis or self-harm language, we will stop and redirect you to immediate human help.",
      yourSession: "Your session",
      emptySession:
        "You will get a short emotional summary, one grounding exercise, one journal prompt, and one clear closing thought. This is designed to feel more like a ritual than a chatbot.",
      crisisTitle: "Urgent human support matters most right now",
      openSafety: "Open safety page",
      summaryLabel: "Summary",
      groundingLabel: "Grounding",
      promptLabel: "Journal prompt",
      nextStepLabel: "Next step",
      saveButton: "Save privately",
      openJournal: "Open journal",
      premiumNote:
        "Premium unlocks full history, deeper prompts, and weekly recaps. Anonymous users save locally; signed-in users can sync to Supabase.",
      savedLocal: "Saved privately on this device. Sign in to sync future entries.",
      savedCloud: "Saved to your private journal.",
      savedFallback: "Cloud save was unavailable, so this entry was saved locally on this device.",
      reflectionPlaceholder: "I keep replaying the same thought...",
      themeOptions: [
        { label: "Night Anxiety", value: "night-anxiety" },
        { label: "Breakup Recovery", value: "breakup-recovery" },
      ],
      feelingOptions: ["Restless", "Heavy", "Numb", "Tender", "Stuck", "Wired"],
      triggerExamples: {
        "night-anxiety": [
          "Mind racing before sleep",
          "Replay of unfinished work",
          "Body tension and doom-scrolling",
        ],
        "breakup-recovery": [
          "I want to text my ex",
          "I keep replaying old messages",
          "I feel replaced and ashamed",
        ],
      },
    },
    journal: {
      eyebrow: "Saved reflections",
      overviewTitle: "Private reflection history",
      authDescription:
        "Signed-in history is loaded from Supabase so your reflections can follow you across devices.",
      anonDescription: "Anonymous history stays on this device until you decide to sign in and sync.",
      recentSessions: "Recent sessions",
      noEntries:
        "No private entries yet. Start your first check-in and save one reflection to see your journal take shape.",
      savedEntries: "Saved entries",
      averageIntensity: "Average intensity",
      primaryTheme: "Primary theme",
      noValue: "—",
    },
    auth: {
      eyebrow: "Passwordless access",
      title: "Sign in quietly",
      description:
        "Use a passwordless magic link so saved reflections and billing can stay connected to your own account.",
      emailLabel: "Email",
      sendLink: "Send magic link",
      sending: "Sending...",
      missingConfig: "Supabase env is not connected yet. Add your keys to enable sign-in.",
      sent: "Magic link sent. Open it on this device to complete sign-in.",
    },
    pricing: {
      eyebrow: "Freemium monthly model",
      freeTitle: "Free",
      freeDescription:
        "Enough to feel the ritual and understand whether this style of support helps.",
      premiumTitle: "Premium",
      premiumDescription:
        "For users who want to keep building a calmer, more continuous record.",
      checkoutReady: "Stripe checkout is ready. Sign in before starting premium.",
      checkoutMissing: "Add Stripe env vars to enable live checkout.",
      startFree: "Start free",
      monthlySuffix: "/month",
    },
    blog: {
      pageEyebrow: "Editorial content",
      pageTitle: "Search-friendly calm",
      pageDescription:
        "Foundational content for the first SEO wave: practical, emotionally intelligent articles that connect directly back to the product ritual.",
      detailCta: "Start a private check-in",
      notFoundTitle: "Article not found",
      notFoundDescription: "The requested article could not be found.",
    },
    preview: {
      eyebrow: "Guided check-in",
      title: "How are you feeling right now?",
      labels: ["Restless", "Heavy", "Stuck", "Can’t sleep"],
      steps: [
        {
          title: "Name what feels loud",
          description: "Notice the emotion instead of arguing with it.",
        },
        {
          title: "Follow one gentle prompt",
          description: "A short reflection that lowers urgency and adds clarity.",
        },
      ],
      footer: "Emotional support, not therapy or crisis care.",
    },
    themeLanding: {
      ritualLabel: "One calm ritual",
      benefitTitle: "What this flow is designed to do",
      benefitDescription:
        "This is a short private ritual for naming the moment, lowering urgency, and leaving with one steadier thought. It is deliberately structured, not open-ended therapy imitation.",
      benefitItems: [
        "Anonymous-friendly entry with low pressure",
        "A body-based grounding moment before more thinking",
        "A journaling prompt that leaves you with one next step",
      ],
      safetyCta: "Read safety boundaries",
    },
    safety: {
      eyebrow: "Safety by design",
      title: "Clear boundaries build trust",
      boundaries: [
        "This product is emotional support, not therapy.",
        "It does not provide diagnosis, treatment, or medical advice.",
        "It is not designed for crisis intervention or active self-harm risk.",
        "It is intended for adults in non-crisis emotional distress.",
      ],
      returnCta: "Return to the check-in",
      dangerTitle: "If there is immediate danger",
      resources: [
        "Call or text 988 in the United States for immediate crisis support.",
        "If you believe you may act on self-harm thoughts now, call emergency services or go to the nearest emergency room.",
        "If possible, move toward a trusted person and tell them you need immediate support.",
      ],
      metaTitle: "Safety and boundaries",
      metaDescription:
        "Understand what this product is designed for, and where users should seek immediate human help instead.",
    },
  },
  zh: {
    nav: {
      discover: "发现",
      nightAnxiety: "夜间焦虑",
      breakupRecovery: "失恋恢复",
      blog: "文章",
      pricing: "定价",
      safety: "安全边界",
      signIn: "登录",
      signOut: "退出",
      startCheckIn: "开始一次梳理",
    },
    footer: {
      tagline: "为难熬的夜晚和情绪时刻提供情绪支持与引导式梳理。不是治疗，不是医疗建议，也不是危机干预。",
      app: "应用",
      journal: "记录",
      pricing: "定价",
      safety: "安全边界",
      blog: "文章",
    },
    home: {
      eyebrow: "给难熬夜晚和情绪时刻的情绪支持工具",
      title: "一个私密空间，帮你把困难情绪慢慢理清。",
      description:
        "为难熬的夜晚和情绪时刻提供引导式梳理。私密、克制、有结构，在你需要一点清晰感的时候随时可用。",
      startCta: "开始一次私密梳理",
      exploreCta: "探索主题",
      pills: ["匿名友好", "引导式日记", "不是治疗或危机干预"],
      chooseTitle: "从你此刻最需要的主题开始",
      chooseDescription: "从具体的情绪时刻进入，会比面对一个空白聊天框更容易开始。",
      ritualTitle: "它更像一个情绪仪式，而不是聊天框",
      ritualDescription: "每一次流程都围绕小而完整的情绪整理设计：一个感受、一个落地动作、一次反思、一个更稳的下一步。",
      ritualSteps: [
        { title: "先说清楚你在感受什么", description: "把模糊情绪拆成一个可命名的感受。" },
        { title: "跟随一个温和提示", description: "不是无限对话，而是把情绪慢慢落地。" },
        { title: "带着一个清晰念头离开", description: "你不需要立刻解决全部问题，只需要稳定一点。" },
      ],
      privacyTitle: "安静，是产品的一部分",
      privacyItems: ["支持匿名开始。", "语言克制，不扮演治疗师。", "遇到高危表达会中断普通流程并给出求助提示。"],
      journalTitle: "看见情绪如何一点点变化",
      journalItems: ["私密保存反思记录。", "用标签和主题看见反复出现的模式。", "付费版解锁更长历史、周度总结和更深入的引导问题。"],
      pricingTitle: "先轻一点开始，需要时再深入",
      pricingDescription: "你可以先免费、私密地开始。只有当你想要更多梳理次数、更长历史记录和更稳定的整理节奏时，再考虑升级。",
      seoTitle: "一个私密空间，帮你把困难情绪慢慢理清",
      seoSectionTitle: "先读一点，再决定要不要开始",
      seoSectionDescription: "你可以先看看关于夜间焦虑、失恋反刍和情绪整理的实用文章，再决定这类工具是否适合现在的你。",
    },
    discover: {
      eyebrow: "主题发现页",
      title: "按情绪时刻发现支持，而不是按角色浏览。",
      description: "这更适合 AI Mind Nest。用户看到的是具体的情绪场景，而不是虚拟陪伴人格。",
      categories: ["难熬夜晚", "失恋", "工作压垮", "孤独", "恢复专注", "异乡情绪"],
      sectionTitle: "首发主题",
      sectionDescription: "先从具体时刻切入，再深入到流程、提示词与记录沉淀。",
      whyTitle: "为什么这种结构更适合你",
      whyItems: [
        "用户看到的是真实情绪场景，而不是抽象 AI 角色。",
        "每张卡片都能自然延伸到流程、prompt 和长期记录。",
        "这种结构也更适合后续做 SEO、本地化和多语言扩展。",
      ],
      openTheme: "进入主题",
      comingSoonLabel: "即将推出",
      cards: [
        {
          title: "夜间焦虑",
          description: "当夜里一切都变得更响时，一个更柔和的进入方式。",
          tag: "已上线",
          href: "/night-anxiety",
        },
        {
          title: "失恋恢复",
          description: "适合反复想起前任、忍不住联系、一直反刍的人。",
          tag: "已上线",
          href: "/breakup-recovery",
        },
        {
          title: "倦怠重置",
          description: "后续扩展主题，针对情绪疲惫、厌倦和工作耗竭。",
          tag: "即将推出",
          comingSoon: true,
        },
        {
          title: "孤独夜晚",
          description: "后续扩展主题，针对傍晚到深夜的空心感和隔离感。",
          tag: "即将推出",
          comingSoon: true,
        },
      ],
    },
    app: {
      eyebrow: "引导式 session",
      title: "几分钟内，完成一次有引导的情绪梳理。",
      themeLabel: "选择主题",
      feelingLabel: "现在更接近哪种感受？",
      triggerLabel: "什么最牵动你？",
      intensityLabel: "现在强度有多高？",
      reflectionLabel: "用你自己的话说出来",
      startButton: "开始一次私密梳理",
      pendingButton: "正在生成引导",
      beginPrivately: "私密开始",
      flowDescription: "这个流程只服务于非危机场景的情绪支持。如果出现自伤或危机语言，我们会停止普通流程并提示你寻求人类帮助。",
      yourSession: "本次结果",
      emptySession: "你会得到一段情绪摘要、一个 grounding 动作、一个 journaling prompt，以及一句更稳的收尾念头。",
      crisisTitle: "现在最重要的是尽快连接真实的人类支持",
      openSafety: "打开安全说明",
      summaryLabel: "情绪摘要",
      groundingLabel: "落地动作",
      promptLabel: "记录提示",
      nextStepLabel: "下一步",
      saveButton: "私密保存",
      openJournal: "打开记录",
      premiumNote: "Premium 解锁完整历史、更深 prompts 和每周总结。匿名用户本地保存，登录用户可同步到 Supabase。",
      savedLocal: "已保存在当前设备。登录后可同步后续记录。",
      savedCloud: "已保存到你的私密记录。",
      savedFallback: "云端保存暂时不可用，已回退到本地设备保存。",
      reflectionPlaceholder: "我一躺下脑子就停不下来……",
      themeOptions: [
        { label: "夜间焦虑", value: "night-anxiety" },
        { label: "失恋恢复", value: "breakup-recovery" },
      ],
      feelingOptions: ["紧绷", "沉重", "麻木", "脆弱", "卡住了", "停不下来"],
      triggerExamples: {
        "night-anxiety": ["睡前脑子停不下来", "一直回放没做完的事", "身体紧绷加上停不下来的刷屏"],
        "breakup-recovery": ["我很想联系前任", "我一直在回看过去的消息", "我觉得自己被替代了，也很羞耻"],
      },
    },
    journal: {
      eyebrow: "已保存的反思",
      overviewTitle: "私密记录历史",
      authDescription: "登录后，历史记录会从 Supabase 读取，你可以跨设备继续使用。",
      anonDescription: "匿名状态下，历史只保存在当前设备，直到你决定登录同步。",
      recentSessions: "最近 sessions",
      noEntries: "还没有私密记录。先完成一次 check-in 并保存，记录页就会开始形成。",
      savedEntries: "已保存条数",
      averageIntensity: "平均强度",
      primaryTheme: "主要主题",
      noValue: "—",
    },
    auth: {
      eyebrow: "无密码登录",
      title: "安静地登录",
      description: "用 magic link 把你的记录和订阅绑定到自己的账号上。",
      emailLabel: "邮箱",
      sendLink: "发送 magic link",
      sending: "发送中...",
      missingConfig: "Supabase 环境变量还没接好，配置后即可启用登录。",
      sent: "邮件已发送，请在当前设备打开链接完成登录。",
    },
    pricing: {
      eyebrow: "Freemium 月付",
      freeTitle: "免费版",
      freeDescription: "足够先感受这套情绪流程是否适合你。",
      premiumTitle: "高级版",
      premiumDescription: "给想长期记录、持续整理、形成节奏的用户。",
      checkoutReady: "Stripe 已接好，登录后即可进入付费流程。",
      checkoutMissing: "补齐 Stripe 环境变量后即可启用真实结账。",
      startFree: "免费开始",
      monthlySuffix: "/月",
    },
    blog: {
      pageEyebrow: "编辑内容",
      pageTitle: "适合搜索进入的 calm editorial 内容",
      pageDescription: "第一波 SEO 会从实用、克制、情绪友好的文章开始，再自然连接回产品流程。",
      detailCta: "开始一次私密梳理",
      notFoundTitle: "文章不存在",
      notFoundDescription: "没有找到你访问的那篇文章。",
    },
    preview: {
      eyebrow: "引导式梳理",
      title: "你现在更接近哪种感受？",
      labels: ["紧绷", "沉重", "卡住了", "睡不着"],
      steps: [
        {
          title: "先命名现在最响的感受",
          description: "先看见情绪，而不是马上和它对抗。",
        },
        {
          title: "跟随一个温和提示",
          description: "用一个简短提示，先把急迫感降下来。",
        },
      ],
      footer: "这是情绪支持，不是治疗，也不是危机干预。",
    },
    themeLanding: {
      ritualLabel: "一个安静的情绪仪式",
      benefitTitle: "这个流程真正想帮你做到什么",
      benefitDescription: "它是一个短而私密的流程，帮你命名当下、降低急迫感，并带着一个更稳的念头离开，而不是模仿治疗对话。",
      benefitItems: ["匿名友好的低压入口", "先让身体落地，再继续想", "用一个 journaling prompt 帮你收尾并带走下一步"],
      safetyCta: "查看安全边界",
    },
    safety: {
      eyebrow: "安全边界内建于设计中",
      title: "清楚的边界，才会有信任",
      boundaries: [
        "这个产品提供的是情绪支持，不是治疗。",
        "它不提供诊断、治疗方案或医疗建议。",
        "它并不是为危机干预或正在发生的自伤风险设计的。",
        "它面向处在非危机场景中的成年用户。",
      ],
      returnCta: "回到 check-in",
      dangerTitle: "如果现在存在即时危险",
      resources: [
        "如果你人在美国，请立即拨打或短信联系 988，获取危机支持。",
        "如果你觉得自己现在可能会采取自伤行动，请立刻联系急救服务或前往最近的急诊室。",
        "如果可以，请尽快靠近一个值得信任的人，并明确告诉对方你现在需要即时支持。",
      ],
      metaTitle: "安全与边界说明",
      metaDescription: "了解这个产品适合做什么，以及在什么情况下应该优先寻求人类即时帮助。",
    },
  },
  es: {
    nav: {
      discover: "Explorar",
      nightAnxiety: "Ansiedad nocturna",
      breakupRecovery: "Recuperación de ruptura",
      blog: "Blog",
      pricing: "Precios",
      safety: "Seguridad",
      signIn: "Iniciar sesión",
      signOut: "Cerrar sesión",
      startCheckIn: "Empezar check-in",
    },
    footer: {
      tagline:
        "Apoyo emocional y reflexión guiada para noches difíciles y momentos difíciles. No es terapia, consejo médico ni atención de crisis.",
      app: "App",
      journal: "Diario",
      pricing: "Precios",
      safety: "Seguridad",
      blog: "Blog",
    },
    home: {
      eyebrow: "Bienestar emocional para noches difíciles y momentos difíciles",
      title: "Un espacio privado para procesar emociones difíciles.",
      description:
        "Reflexión guiada para noches difíciles y momentos difíciles. Privado, estructurado y disponible cuando necesitas un poco más de claridad.",
      startCta: "Empezar check-in privado",
      exploreCta: "Explorar temas",
      pills: ["Anónimo al inicio", "Diario guiado", "No es terapia ni atención de crisis"],
      chooseTitle: "Elige el momento para el que necesitas apoyo",
      chooseDescription:
        "El producto empieza como un hub de bienestar con entradas temáticas concretas, no como un mercado de personajes.",
      ritualTitle: "Un ritual, no un chatbot",
      ritualDescription:
        "La primera versión está diseñada como pequeños rituales emocionales: una emoción, un paso de regulación, una reflexión y un siguiente paso más claro.",
      ritualSteps: [
        { title: "Nombra lo que sientes", description: "Empieza con una emoción precisa, no con una niebla enorme." },
        { title: "Sigue una guía suave", description: "Un check-in breve pensado para bajar la urgencia." },
        { title: "Sal con una idea más clara", description: "Un cierre pequeño y más estable para la próxima hora." },
      ],
      privacyTitle: "Silencio por diseño",
      privacyItems: [
        "Entrada anónima para empezar antes de crear una cuenta.",
        "Lenguaje suave y no clínico que no finge ser un terapeuta.",
        "Interrupción automática y guía de crisis si aparece lenguaje de alto riesgo.",
      ],
      journalTitle: "Un registro de cómo cambia tu clima interior",
      journalItems: [
        "Guarda reflexiones en privado y vuelve a leerlas después.",
        "Usa etiquetas y temas recurrentes para notar patrones.",
        "Premium desbloquea historial más profundo, resúmenes semanales y mejores prompts.",
      ],
      pricingTitle: "Empieza suave y profundiza si te ayuda",
      pricingDescription:
        "Puedes empezar en privado y gratis. Mejora solo si quieres más sesiones, más historial y un ritmo de reflexión más constante.",
      seoTitle: "Un espacio privado para procesar emociones difíciles",
      seoSectionTitle: "Lee un poco antes de empezar",
      seoSectionDescription:
        "Explora artículos calmados y prácticos sobre ansiedad nocturna, ruptura y reflexión emocional antes de decidir si esta herramienta encaja contigo.",
    },
    discover: {
      eyebrow: "Temas y entradas suaves",
      title: "Explora apoyo por momento, no por personaje.",
      description:
        "Esta capa de descubrimiento está pensada para bienestar emocional. En lugar de compañeros ficticios, el usuario ve momentos reales que necesita procesar.",
      categories: [
        "Noches difíciles",
        "Ruptura",
        "Estrés laboral",
        "Soledad",
        "Recuperar enfoque",
        "Emociones de expatriado",
      ],
      sectionTitle: "Temas destacados",
      sectionDescription:
        "Empieza por situaciones emocionales concretas y luego profundiza en rituales, prompts e historial.",
      whyTitle: "Por qué esto funciona mejor",
      whyItems: [
        "Las personas exploran momentos emocionales reales, no personalidades abstractas de IA.",
        "Cada tarjeta puede llevar a un ritual claro, un prompt de diario y una práctica recurrente.",
        "Esta estructura es mucho más fácil de localizar para SEO, paid traffic y crecimiento multilingüe.",
      ],
      openTheme: "Abrir tema",
      comingSoonLabel: "Próximamente",
      cards: [
        {
          title: "Ansiedad nocturna",
          description: "Una forma más suave de entrar en la noche cuando tu mente no se detiene.",
          tag: "Activo",
          href: "/night-anxiety",
        },
        {
          title: "Recuperación de ruptura",
          description: "Reflexión estructurada para duelo, impulsos y rumiación relacional.",
          tag: "Activo",
          href: "/breakup-recovery",
        },
        {
          title: "Reset de burnout",
          description: "Ruta futura para fatiga emocional, agotamiento y sobrecarga laboral.",
          tag: "Próximamente",
          comingSoon: true,
        },
        {
          title: "Soledad al final del día",
          description: "Ruta futura para aislamiento silencioso y vacío nocturno.",
          tag: "Próximamente",
          comingSoon: true,
        },
      ],
    },
    app: {
      eyebrow: "Sesión guiada",
      title: "Un check-in guiado en pocos minutos.",
      themeLabel: "Elige tu tema",
      feelingLabel: "¿Cómo se siente ahora?",
      triggerLabel: "¿Qué te está tirando más fuerte?",
      intensityLabel: "¿Qué intensidad tiene ahora?",
      reflectionLabel: "Ponlo en tus propias palabras",
      startButton: "Empezar check-in privado",
      pendingButton: "Guiando tu check-in",
      beginPrivately: "Empieza en privado",
      flowDescription:
        "Este flujo está diseñado para apoyo emocional no clínico. Si detectamos lenguaje de crisis o autolesión, detendremos el flujo y te redirigiremos a ayuda humana inmediata.",
      yourSession: "Tu sesión",
      emptySession:
        "Recibirás un resumen emocional breve, un ejercicio de grounding, un prompt de diario y un pensamiento final más claro.",
      crisisTitle: "El apoyo humano urgente es lo más importante ahora",
      openSafety: "Abrir página de seguridad",
      summaryLabel: "Resumen",
      groundingLabel: "Grounding",
      promptLabel: "Prompt de diario",
      nextStepLabel: "Siguiente paso",
      saveButton: "Guardar en privado",
      openJournal: "Abrir diario",
      premiumNote:
        "Premium desbloquea historial completo, prompts más profundos y resúmenes semanales. Los usuarios anónimos guardan localmente; los usuarios con sesión pueden sincronizar con Supabase.",
      savedLocal: "Guardado en este dispositivo. Inicia sesión para sincronizar futuras entradas.",
      savedCloud: "Guardado en tu diario privado.",
      savedFallback: "El guardado en la nube no estaba disponible, así que esta entrada se guardó localmente.",
      reflectionPlaceholder: "No puedo dejar de darle vueltas a esto...",
      themeOptions: [
        { label: "Ansiedad nocturna", value: "night-anxiety" },
        { label: "Recuperación de ruptura", value: "breakup-recovery" },
      ],
      feelingOptions: ["Inquieto", "Pesado", "Entumecido", "Sensible", "Atascado", "Acelerado"],
      triggerExamples: {
        "night-anxiety": [
          "La mente no baja el ritmo antes de dormir",
          "Sigo repasando trabajo pendiente",
          "Tensión corporal y scroll infinito",
        ],
        "breakup-recovery": [
          "Quiero escribirle a mi ex",
          "Sigo repasando mensajes antiguos",
          "Me siento reemplazado y avergonzado",
        ],
      },
    },
    journal: {
      eyebrow: "Reflexiones guardadas",
      overviewTitle: "Historial privado de reflexión",
      authDescription:
        "El historial con sesión iniciada se carga desde Supabase para acompañarte entre dispositivos.",
      anonDescription: "El historial anónimo permanece en este dispositivo hasta que decidas iniciar sesión.",
      recentSessions: "Sesiones recientes",
      noEntries:
        "Todavía no hay entradas privadas. Empieza tu primer check-in y guarda una reflexión para ver crecer tu diario.",
      savedEntries: "Entradas guardadas",
      averageIntensity: "Intensidad media",
      primaryTheme: "Tema principal",
      noValue: "—",
    },
    auth: {
      eyebrow: "Acceso sin contraseña",
      title: "Inicia sesión con calma",
      description:
        "Usa un magic link para conectar tus reflexiones guardadas y la facturación con tu propia cuenta.",
      emailLabel: "Correo",
      sendLink: "Enviar magic link",
      sending: "Enviando...",
      missingConfig: "Supabase todavía no está configurado. Añade tus claves para habilitar el acceso.",
      sent: "Magic link enviado. Ábrelo en este dispositivo para completar el acceso.",
    },
    pricing: {
      eyebrow: "Freemium mensual",
      freeTitle: "Gratis",
      freeDescription: "Lo suficiente para sentir el ritual y ver si este tipo de apoyo te sirve.",
      premiumTitle: "Premium",
      premiumDescription:
        "Para quienes quieren construir un registro más continuo y más calmado.",
      checkoutReady: "Stripe está listo. Inicia sesión antes de comenzar premium.",
      checkoutMissing: "Añade las variables de Stripe para activar el checkout real.",
      startFree: "Empezar gratis",
      monthlySuffix: "/mes",
    },
    blog: {
      pageEyebrow: "Contenido editorial",
      pageTitle: "Calma pensada para búsqueda",
      pageDescription:
        "Contenido base para la primera ola SEO: artículos prácticos y emocionalmente inteligentes que regresan de forma natural al ritual del producto.",
      detailCta: "Empezar check-in privado",
      notFoundTitle: "Artículo no encontrado",
      notFoundDescription: "No pudimos encontrar el artículo que pediste.",
    },
    preview: {
      eyebrow: "Check-in guiado",
      title: "¿Cómo te sientes ahora mismo?",
      labels: ["Inquieto", "Pesado", "Atascado", "No puedo dormir"],
      steps: [
        {
          title: "Nombra lo que se siente fuerte",
          description: "Observa la emoción sin discutir con ella.",
        },
        {
          title: "Sigue una guía suave",
          description: "Una reflexión corta que baja la urgencia y suma claridad.",
        },
      ],
      footer: "Apoyo emocional, no terapia ni atención de crisis.",
    },
    themeLanding: {
      ritualLabel: "Un ritual calmado",
      benefitTitle: "Para qué está diseñado este flujo",
      benefitDescription:
        "Es un ritual corto y privado para nombrar el momento, bajar la urgencia y salir con una idea más estable. Está estructurado a propósito, no imita terapia abierta.",
      benefitItems: [
        "Anónimo al inicio y con baja presión",
        "Un momento de grounding corporal antes de pensar más",
        "Un prompt de journaling que te deja con un siguiente paso",
      ],
      safetyCta: "Leer límites de seguridad",
    },
    safety: {
      eyebrow: "Seguridad por diseño",
      title: "Los límites claros construyen confianza",
      boundaries: [
        "Este producto ofrece apoyo emocional, no terapia.",
        "No ofrece diagnóstico, tratamiento ni consejo médico.",
        "No está diseñado para intervención en crisis ni riesgo activo de autolesión.",
        "Está pensado para personas adultas en malestar emocional sin crisis inmediata.",
      ],
      returnCta: "Volver al check-in",
      dangerTitle: "Si hay peligro inmediato",
      resources: [
        "Llama o envía un mensaje al 988 en Estados Unidos para apoyo inmediato en crisis.",
        "Si crees que podrías actuar sobre pensamientos de autolesión ahora mismo, llama a emergencias o ve a la sala de urgencias más cercana.",
        "Si es posible, acércate a una persona de confianza y dile claramente que necesitas apoyo inmediato.",
      ],
      metaTitle: "Seguridad y límites",
      metaDescription:
        "Entiende para qué está diseñado este producto y cuándo conviene buscar ayuda humana inmediata.",
    },
  },
};

export function getDictionary(locale: AppLocale) {
  return dictionaries[locale];
}
