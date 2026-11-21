import { createFileRoute } from "@tanstack/react-router";
import { ContentStudioPage } from "@/components/pages/ContentStudioPage";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/th/services/ai-content-studio")({
  head: () => pageHead("th", "contentStudio"),
  component: ContentStudioPage,
});
