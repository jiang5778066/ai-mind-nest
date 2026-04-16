import { NextResponse } from "next/server";

import {
  getJournalEntriesForCurrentUser,
  saveJournalEntryForCurrentUser,
} from "@/lib/journal";
import { JournalEntry } from "@/lib/types";

export async function GET() {
  const entries = await getJournalEntriesForCurrentUser();
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  const body = (await request.json()) as JournalEntry;
  const result = await saveJournalEntryForCurrentUser(body);

  return NextResponse.json(
    {
      message: result.ok ? "Saved." : "Could not save entry.",
      error: "error" in result ? result.error : undefined,
    },
    { status: result.status },
  );
}
