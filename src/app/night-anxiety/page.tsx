import { ThemeLanding } from "@/components/theme-landing";
import { getThemeDefinition } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

const theme = getThemeDefinition("night-anxiety");

export const metadata = buildMetadata({
  title: theme?.seoTitle || "Night Anxiety",
  description: theme?.seoDescription || "",
  path: "/night-anxiety",
  keywords: theme?.keywords || [],
});

export default function NightAnxietyPage() {
  if (!theme) {
    return null;
  }

  return <ThemeLanding theme={theme} locale="en" />;
}
