import { createFileRoute } from "@tanstack/react-router";
import { FdePage } from "@/components/pages/FdePage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services/forward-deployed-ai")({
  head: () => pageHead("en", "fde"),
  component: FdePage,
});
