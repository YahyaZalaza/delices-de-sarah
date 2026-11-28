import Image from "next/image";
import { instagramHighlights } from "@/data/gallery";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";
import { InstagramDesktop } from "@/components/InstagramDesktop";

export function InstagramSection() {
  return (
    <section className="blush-scene py-14 sm:py-20 min-[1100px]:bg-transparent min-[1100px]:py-0">
      <div className="min-[1100px]:hidden">
      <div className="shell">
        <Reveal>
          <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">
            {siteSettings.instagram.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {siteSettings.instagram.text}
          </p>
        </Reveal>
      </div>
      <div className="carousel carousel-desktop cols-6 mt-7 px-5 md:mx-auto md:w-[min(1120px,calc(100%-2.5rem))] md:px-0">
        {instagramHighlights.map((item) => (
          <a
            key={item.id}
            href={socialLinks.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="photo-card w-[min(62vw,220px)] shrink-0 md:w-auto"
            aria-label={`${item.title} sur Instagram`}
          >
            <span className="photo-frame block aspect-square rounded-[1.3rem]">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 62vw, 16vw" className="object-cover" />
              <span className="photo-glow" />
            </span>
          </a>
        ))}
      </div>
      <div className="shell mt-7">
        <a
          href={socialLinks.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-berry"
        >
          <InstagramGlyph className="h-5 w-5" />
          {siteSettings.instagram.cta}
        </a>
      </div>
      </div>
      <InstagramDesktop />
    </section>
  );
}
