import { getAiRelayConfig } from "@/lib/env";
import { buildGuidedSession } from "@/lib/guidance";
import { GuidedSession, SessionInput } from "@/lib/types";

type RelayPayload = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

function buildPrompt(input: SessionInput) {
  return [
    "You are an emotional wellness assistant.",
    "You are not a therapist and must not give medical advice.",
    `Write the response in locale: ${input.locale ?? "en"}.`,
    "Return strict JSON with keys: summary, validation, prompt, closingThought, grounding, nextStep, tags.",
    `Theme: ${input.theme}`,
    `Feeling: ${input.feeling}`,
    `Trigger: ${input.trigger}`,
    `Intensity: ${input.intensity}`,
    `Reflection: ${input.reflection}`,
  ].join("\n");
}

function tryParseRelayResponse(content: string): GuidedSession | null {
  try {
    return JSON.parse(content) as GuidedSession;
  } catch {
    return null;
  }
}

export async function generateGuidedSession(input: SessionInput) {
  const relay = getAiRelayConfig();

  if (!relay.enabled) {
    return buildGuidedSession(input, input.locale);
  }

  try {
    const response = await fetch(`${relay.baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${relay.apiKey}`,
      },
      body: JSON.stringify({
        model: relay.model,
        temperature: 0.6,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You produce short, safe emotional wellness reflections for journaling tools.",
          },
          {
            role: "user",
            content: buildPrompt(input),
          },
        ],
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return buildGuidedSession(input, input.locale);
    }

    const payload = (await response.json()) as RelayPayload;
    const content = payload.choices?.[0]?.message?.content;

    if (!content) {
      return buildGuidedSession(input, input.locale);
    }

    return tryParseRelayResponse(content) ?? buildGuidedSession(input, input.locale);
  } catch {
    return buildGuidedSession(input, input.locale);
  }
}
