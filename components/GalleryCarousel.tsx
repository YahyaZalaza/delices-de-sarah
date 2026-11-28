"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, type GalleryItem } from "@/data/gallery";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph } from "@/components/Brand";
import { GalleryDesktop, galleryDesktopSrc } from "@/components/GalleryDesktop";
import { Reveal } from "@/components/Reveal";

export function GalleryCarousel({
  items = gallery,
  layout = "carousel",
  showHeader = true,
}: {
  items?: GalleryItem[];
  layout?: "carousel" | "grid";
  showHeader?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | null>(null);

  useEffect(() => {
    if (active == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((index) => (index == null ? index : (index + 1) % items.length));
      }
      if (event.key === "ArrowLeft") {
        setActive((index) =>
          index == null ? index : (index - 1 + items.length) % items.length,
        );
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, items.length]);

  const current = active == null ? null : items[active];

    return (
    <section
      id={showHeader ? "galerie" : undefined}
      className={
        showHeader
          ? "bg-cream py-14 sm:py-20 min-[1100px]:bg-transparent min-[1100px]:py-0"
          : "bg-cream py-14 sm:py-20"
      }
    >
      {showHeader && (
        <div className="min-[1100px]:hidden">
          <div className="shell mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">
                {siteSettings.gallery.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                {siteSettings.gallery.subtitle}
              </p>
            </Reveal>
            <a
              href={socialLinks.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-berry"
            >
              <InstagramGlyph className="h-4 w-4" />
              {siteSettings.gallery.instagram}
            </a>
          </div>
          {layout === "carousel" && (
            <p className="shell mb-3 text-xs uppercase tracking-[0.16em] text-berry/80 md:hidden">
              Glissez les créations
            </p>
          )}
          {layout === "carousel" && (
            <div className="carousel carousel-desktop cols-4 px-5 md:mx-auto md:w-[min(1120px,calc(100%-2.5rem))] md:px-0">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="w-[min(78vw,300px)] shrink-0 text-left md:w-auto"
                  onClick={() => {
                    setActiveSrc(null);
                    setActive(index);
                  }}
                >
                  <span className="photo-frame block aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 78vw, 25vw"
                      className="object-cover"
                    />
                    <span className="photo-glow" />
                  </span>
                  <span className="mt-2.5 block font-display text-xl text-ink">{item.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {layout === "grid" && (
        <div className="shell grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="text-left"
              onClick={() => {
                setActiveSrc(null);
                setActive(index);
              }}
            >
              <span className="photo-frame block aspect-[4/5]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 25vw"
                  className="object-cover"
                />
                <span className="photo-glow" />
              </span>
              <span className="mt-2.5 block font-display text-xl text-ink">{item.title}</span>
            </button>
          ))}
        </div>
      )}

      {showHeader && layout === "carousel" && (
        <GalleryDesktop
          items={items}
          onSelect={(index) => {
            const item = items[index];
            setActiveSrc(item ? galleryDesktopSrc(item) : null);
            setActive(index);
          }}
        />
      )}

      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#4a2430]/72 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-cream sm:aspect-[5/4]">
              <Image
                src={activeSrc ? galleryDesktopSrc(current) : current.image}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center font-display text-2xl text-white">{current.title}</p>
            <button
              type="button"
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-ink"
              onClick={() => setActive(null)}
            >
              <X aria-hidden="true" />
              <span className="sr-only">Fermer</span>
            </button>
            <button
              type="button"
              className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink"
              onClick={() =>
                setActive((index) =>
                  index == null ? index : (index - 1 + items.length) % items.length,
                )
              }
            >
              <ChevronLeft aria-hidden="true" />
              <span className="sr-only">Photo précédente</span>
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink"
              onClick={() =>
                setActive((index) => (index == null ? index : (index + 1) % items.length))
              }
            >
              <ChevronRight aria-hidden="true" />
              <span className="sr-only">Photo suivante</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
