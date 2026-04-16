import { ThemeLanding } from "@/components/theme-landing";
import { getThemeDefinition } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const theme = getThemeDefinition("breakup-recovery");

export const metadata = buildMetadata({
  title: theme?.seoTitle || "Breakup Recovery",
  description: theme?.seoDescription || "",
  path: "/breakup-recovery",
  keywords: theme?.keywords || [],
});

export default function BreakupRecoveryPage() {
  if (!theme) {
    return null;
  }

  return <ThemeLanding theme={theme} locale="en" />;
}
