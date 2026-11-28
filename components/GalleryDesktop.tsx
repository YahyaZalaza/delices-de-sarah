import Image from "next/image";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph } from "@/components/Brand";
import { TitleArrive } from "@/components/TitleArrive";

const desktopTitles: Record<string, string> = {
  "fruits-rouges": "Douceurs aux fruits rouges",
};

const desktopShots: Record<string, string> = {
  cookies: "/images/gallery-cookies.jpg",
};

const frames: Record<string, string> = {
  chocolat: "object-[center_38%]",
  cupcakes: "object-center",
  macarons: "object-center",
  cookies: "object-center",
  framboise: "object-[center_42%]",
  tartelettes: "object-center",
  personnalise: "object-[center_30%]",
  "fruits-rouges": "object-center",
};

function splitTitle(title: string) {
  const parts = title.split(" ");
  if (parts.length < 2) return { first: title, rest: "" };
  return { first: parts[0], rest: parts.slice(1).join(" ") };
}

export function galleryDesktopSrc(item: GalleryItem) {
  return desktopShots[item.id] ?? item.image;
}

export function GalleryDesktop({
  items,
  onSelect,
}: {
  items: GalleryItem[];
  onSelect: (index: number) => void;
}) {
  const { gallery: copy } = siteSettings;

  return (
    <div className="galerie-scene relative hidden overflow-hidden min-[1100px]:block">
      <Image src="/images/gallery-bg.jpg" alt="" fill sizes="100vw" className="object-cover object-center" />
      <div className="relative mx-auto w-full max-w-[1280px] px-8 py-16 xl:py-20">
        <div className="flex items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 text-[#e7a0b0]" aria-hidden="true">
              <span className="h-px w-16 bg-[#e7a3b6]" />
              <Heart className="h-4 w-4 fill-[#E34F70] text-[#E34F70]" />
              <span className="h-px w-8 bg-[#e7a3b6]" />
            </p>
            <h2 className="mt-2 font-display text-[clamp(4.6rem,6vw,6.6rem)] font-bold leading-none tracking-[-0.03em]">
              <TitleArrive from="right" className="inline-flex items-center gap-3">
                <span className="crea-choc">Galerie</span>
                <Heart className="h-[0.38em] w-[0.38em] fill-[#E34F70] text-[#E34F70]" aria-hidden="true" />
                <svg viewBox="0 0 78 28" className="h-[0.22em] w-[0.7em] text-[#e7a0b0]" aria-hidden="true">
                  <path
                    d="M2 18c8-14 18-14 26-2s14 14 24 2 16-12 24-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </TitleArrive>
            </h2>
            <p className="mt-3 text-[1.45rem] font-semibold leading-snug text-[#3F211E]">{copy.subtitle}</p>
          </div>
          <div className="relative shrink-0">
            <span className="pointer-events-none absolute -left-8 -top-4 text-[#e7a0b0]" aria-hidden="true">
              <Heart className="h-3.5 w-3.5 fill-current" />
              <Sparkles className="ml-1 mt-1 h-3.5 w-3.5" />
            </span>
            <a href={socialLinks.instagramUrl} target="_blank" rel="noopener noreferrer" className="crea-see">
              <InstagramGlyph className="h-4 w-4" />
              {copy.instagram}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {items.map((item, index) => {
            const title = desktopTitles[item.id] ?? item.title;
            const { first, rest } = splitTitle(title);
            return (
              <button
                key={item.id}
                type="button"
                className="galerie-card text-left"
                onClick={() => onSelect(index)}
              >
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={galleryDesktopSrc(item)}
                    alt={item.alt}
                    fill
                    sizes="25vw"
                    className={`galerie-photo object-cover ${frames[item.id] ?? "object-center"}`}
                  />
                </span>
                <span className="flex min-h-[3.6rem] items-center justify-center px-3 py-3 text-center font-display text-[1.4rem] font-bold leading-tight">
                  <span>
                    <span className="crea-choc">{first}</span>
                    {rest ? (
                      <>
                        {" "}
                        <span className="crea-berry">{rest}</span>
                      </>
                    ) : null}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
