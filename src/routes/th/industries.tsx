import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/pages/IndustriesPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/industries")({
  head: () => pageHead("th", "industries"),
  component: IndustriesPage,
});
