import { createFileRoute, notFound } from "@tanstack/react-router";
import { PitchViewer } from "@/components/pages/PitchViewer";
import { SITE } from "@/lib/i18n";
import { getPitch } from "@/lib/pitches";

// Private-link pitch decks: never indexed, never listed in the sitemap.
export const Route = createFileRoute("/pitch/$slug")({
  loader: ({ params }) => {
    const pitch = getPitch(params.slug);
    if (!pitch) throw notFound();
    return pitch;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.title} — ${loaderData.subtitle} | SIXSHEET Tech`;
    const description = `A presentation prepared for ${loaderData.client} by SIXSHEET Tech.`;
    const image = `${SITE}/pitch/${loaderData.slug}/og.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "noindex, nofollow, noarchive" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: image },
        { property: "og:url", content: `${SITE}/pitch/${loaderData.slug}` },
        { name: "twitter:title", content: title },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: function Pitch() {
    return <PitchViewer pitch={Route.useLoaderData()} />;
  },
});
