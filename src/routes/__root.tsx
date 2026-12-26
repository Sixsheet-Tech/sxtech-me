import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { useLang } from "@/lib/i18n";
import { ldScript, organizationSchema, websiteSchema } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SIXSHEET Tech — Creative Tech & AI Company" },
      {
        name: "description",
        content:
          "A creative tech and AI company in Bangkok. Creatives, engineers and AI specialists in one team, turning ideas into content, products and systems people use.",
      },
      { name: "author", content: "SIXSHEET Tech" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SIXSHEET Tech" },
      {
        property: "og:title",
        content: "SIXSHEET Tech — Creative Tech & AI Company",
      },
      {
        property: "og:description",
        content:
          "A creative tech and AI company in Bangkok. Creatives, engineers and AI specialists in one team, turning ideas into content, products and systems people use.",
      },
      { property: "og:image", content: "https://sxtech.me/og-image.jpg" },
      { property: "og:image:alt", content: "SIXSHEET Tech — Creative Tech & AI" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "SIXSHEET Tech — Creative Tech & AI Company",
      },
      {
        name: "twitter:description",
        content:
          "A creative tech and AI company in Bangkok. Creatives, engineers and AI specialists in one team, turning ideas into content, products and systems people use.",
      },
      { name: "twitter:image", content: "https://sxtech.me/og-image.jpg" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon-light.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon-dark.png",
        media: "(prefers-color-scheme: dark)",
      },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
    ],
    scripts: [ldScript(organizationSchema()), ldScript(websiteSchema())],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const lang = useLang();
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
