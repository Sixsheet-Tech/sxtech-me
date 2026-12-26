import { createFileRoute } from "@tanstack/react-router";
import { AiTransformationPage } from "@/components/pages/AiTransformationPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/services/ai-transformation")({
  head: () => pageHead("th", "aiTransformation"),
  component: AiTransformationPage,
});
