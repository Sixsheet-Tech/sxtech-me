import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexPage } from "@/components/pages/BlogPages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead("en", "blog"),
  component: BlogIndexPage,
});
