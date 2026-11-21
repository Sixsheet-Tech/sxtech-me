import { createFileRoute } from "@tanstack/react-router";
import { AiTransformationPage } from "@/components/pages/AiTransformationPage";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/services/ai-transformation")({
  head: () => pageHead("en", "aiTransformation"),
  component: AiTransformationPage,
});
