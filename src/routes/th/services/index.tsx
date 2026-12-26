import { createFileRoute } from "@tanstack/react-router";
import { ServicesHubPage } from "@/components/pages/ServicesHubPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/services/")({
  head: () => pageHead("th", "services"),
  component: ServicesHubPage,
});
