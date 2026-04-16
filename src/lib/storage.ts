import { JournalEntry } from "@/lib/types";

const JOURNAL_KEY = "ai-mind-nest-journal";

export function readJournalEntries(): JournalEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(JOURNAL_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as JournalEntry[];
    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export function saveJournalEntry(entry: JournalEntry) {
  if (typeof window === "undefined") {
    return;
  }

  const currentEntries = readJournalEntries();
  const nextEntries = [entry, ...currentEntries].slice(0, 20);
  window.localStorage.setItem(JOURNAL_KEY, JSON.stringify(nextEntries));
}
