import { createFileRoute } from "@tanstack/react-router";
import { ServicesHubPage } from "@/components/pages/ServicesHubPage";
import { pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/services/")({
  head: () => pageHead("en", "services"),
  component: ServicesHubPage,
});
