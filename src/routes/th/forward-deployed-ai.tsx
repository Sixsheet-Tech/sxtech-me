import { createFileRoute, redirect } from "@tanstack/react-router";

// Forward Deployed AI moved under /services in Nov 2026.
export const Route = createFileRoute("/th/forward-deployed-ai")({
  beforeLoad: () => {
    throw redirect({ to: "/th/services/forward-deployed-ai", statusCode: 301 });
  },
});
