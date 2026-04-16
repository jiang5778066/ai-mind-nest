import { buildMetadata } from "@/lib/metadata";
import { DiscoverPageView } from "@/views/discover-page";

export const metadata = buildMetadata({
  title: "Discover support by moment",
  description:
    "A discovery layer for emotional wellness themes like night anxiety and breakup recovery.",
  path: "/discover",
});

export default function DiscoverPage() {
  return <DiscoverPageView locale="en" />;
}
