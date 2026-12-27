import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/privacy")({
  head: () => pageHead("th", "privacy"),
  component: PrivacyPage,
});
