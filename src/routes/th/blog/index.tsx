import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexPage } from "@/components/pages/BlogPages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/th/blog/")({
  head: () => pageHead("th", "blog"),
  component: BlogIndexPage,
});
