import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/ContactPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/contact")({
  head: () => pageHead("th", "contact"),
  component: ContactPage,
});
