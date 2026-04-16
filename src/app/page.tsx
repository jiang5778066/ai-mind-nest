import { siteDescription } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { HomePageView } from "@/views/home-page";

export const metadata = buildMetadata({
  title: "A private place to process difficult emotions",
  description: siteDescription,
  path: "/",
});

export default function HomePage() {
  return <HomePageView locale="en" />;
}
