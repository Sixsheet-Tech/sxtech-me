import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/ContactPage";
import { validateContactSearch } from "@/lib/contact";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/contact")({
  validateSearch: validateContactSearch,
  head: () => pageHead("th", "contact"),
  component: ContactPage,
});
