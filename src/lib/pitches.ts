/*
 * Client pitch decks shared by private link (sxtech.me/pitch/<slug>).
 * Slides live in public/pitch/<slug>/ as 01.webp … NN.webp, thumbs/NN.webp,
 * og.jpg and the downloadable PDF. Slugs end in a random suffix so the URL
 * can't be guessed; pages are noindex and left out of the sitemap.
 */
export type Pitch = {
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  slides: number;
  /** File name inside public/pitch/<slug>/, or omit to hide the download button. */
  pdf?: string;
};

export const PITCHES: Pitch[] = [
  {
    slug: "asus-expertbook-a7-kprxdg",
    title: "ASUS ExpertBook A7",
    subtitle: "Director’s Treatment · Pitching 2026",
    client: "ASUS",
    slides: 74,
    pdf: "SIXSHEET_ASUS-ExpertBook-A7_Treatment.pdf",
  },
];

export const getPitch = (slug: string) => PITCHES.find((p) => p.slug === slug);

export const slideUrl = (p: Pitch, i: number, thumb = false) =>
  `/pitch/${p.slug}/${thumb ? "thumbs/" : ""}${String(i + 1).padStart(2, "0")}.webp`;
