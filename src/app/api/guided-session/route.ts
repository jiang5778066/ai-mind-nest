import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { generateGuidedSession } from "@/lib/ai";
import { classifySafetyRisk } from "@/lib/safety";
import { GuidedSessionResponse, SessionInput } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as SessionInput;
  const requestLocale = (await headers()).get("x-locale");
  const locale =
    body.locale ?? (requestLocale === "zh" || requestLocale === "es" ? requestLocale : "en");
  const input = { ...body, locale };
  const safety = classifySafetyRisk(input.reflection, locale);

  const response: GuidedSessionResponse = safety.shouldInterrupt
    ? {
        status: "crisis",
        safety,
      }
    : {
        status: "support",
        safety,
        session: await generateGuidedSession(input),
      };

  return NextResponse.json(response);
}
