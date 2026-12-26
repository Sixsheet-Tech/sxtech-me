import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/AboutPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/about")({
  head: () => pageHead("th", "about"),
  component: AboutPage,
});
