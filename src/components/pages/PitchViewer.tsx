import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Maximize2, Minimize2 } from "lucide-react";
import sxMarkLight from "@/assets/sx-mark-light.png";
import { slideUrl, type Pitch } from "@/lib/pitches";

const pad = (n: number) => String(n).padStart(2, "0");

/** Full-screen slide viewer for a client pitch deck (keyboard, swipe, thumbnails, deep links). */
export function PitchViewer({ pitch }: { pitch: Pitch }) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const last = pitch.slides - 1;

  const go = useCallback((i: number) => setIndex(Math.min(last, Math.max(0, i))), [last]);

  // Open on the slide in the URL hash (#12), so a specific slide can be shared.
  useEffect(() => {
    const fromHash = () => {
      const n = parseInt(window.location.hash.slice(1), 10);
      if (n >= 1 && n <= pitch.slides) setIndex(n - 1);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [pitch.slides]);

  useEffect(() => {
    window.history.replaceState(null, "", `#${index + 1}`);
    // Warm the cache for the neighbouring slides.
    for (const j of [index + 1, index + 2, index - 1]) {
      if (j >= 0 && j <= last) new Image().src = slideUrl(pitch, j);
    }
    stripRef.current
      ?.querySelector<HTMLElement>(`[data-i="${index}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index, last, pitch]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) go(index + 1);
      else if (["ArrowLeft", "PageUp"].includes(e.key)) go(index - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
      else if (e.key.toLowerCase() === "f") toggleFullscreen();
      else return;
      e.preventDefault();
    };
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  });

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.();
  }

  const btn =
    "grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:opacity-30";

  return (
    <div ref={rootRef} className="flex min-h-[100dvh] flex-col bg-[#07060c] text-white">
      <header className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <img src={sxMarkLight} alt="SIXSHEET Tech" className="h-6 w-auto shrink-0 md:h-7" />
          <span className="hidden h-6 w-px bg-white/15 sm:block" />
          <div className="min-w-0 leading-tight">
            <div className="truncate font-display text-sm font-extrabold md:text-base">
              {pitch.title}
            </div>
            <div className="truncate text-xs text-white/55">{pitch.subtitle}</div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 font-mono text-sm tabular-nums text-white/70">
            {pad(index + 1)} <span className="text-white/35">/ {pad(pitch.slides)}</span>
          </span>
          {pitch.pdf && (
            <a
              href={`/pitch/${pitch.slug}/${pitch.pdf}`}
              download
              className="hidden items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold shadow-glow hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-4 w-4" /> PDF
            </a>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            className={btn}
            aria-label="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main
        className="relative flex flex-1 items-center justify-center px-2 md:px-16"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className={`${btn} absolute left-3 z-10 hidden md:grid`}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <img
          key={index}
          src={slideUrl(pitch, index)}
          alt={`${pitch.title} — slide ${index + 1}`}
          className="aspect-video max-h-[calc(100dvh-11rem)] w-full max-w-[1600px] rounded-lg object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            go(index + (e.clientX - r.left > r.width / 3 ? 1 : -1));
          }}
        />
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === last}
          className={`${btn} absolute right-3 z-10 hidden md:grid`}
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </main>

      <div
        ref={stripRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 md:px-8 [scrollbar-color:rgba(255,255,255,0.18)_transparent] [scrollbar-width:thin]"
      >
        {Array.from({ length: pitch.slides }, (_, i) => (
          <button
            key={i}
            type="button"
            data-i={i}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            className={`relative shrink-0 overflow-hidden rounded-md transition ${
              i === index
                ? "ring-2 ring-[color:var(--brand-violet)]"
                : "opacity-45 hover:opacity-90"
            }`}
          >
            <img
              src={slideUrl(pitch, i, true)}
              alt=""
              loading="lazy"
              className="h-12 w-auto md:h-14"
            />
          </button>
        ))}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-white/45 md:px-8">
        <span>
          Prepared for {pitch.client} by SIXSHEET Tech · Confidential — please do not forward.
        </span>
        <span className="flex items-center gap-4">
          {pitch.pdf && (
            <a
              href={`/pitch/${pitch.slug}/${pitch.pdf}`}
              download
              className="text-white/70 hover:text-white sm:hidden"
            >
              Download PDF
            </a>
          )}
          <a href="https://sxtech.me" className="hover:text-white">
            sxtech.me
          </a>
        </span>
      </footer>
    </div>
  );
}
