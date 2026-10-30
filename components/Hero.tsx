import Image from "next/image";
import Link from "next/link";
import { Heart, House, Leaf } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

const icons = {
  home: House,
  heart: Heart,
  leaf: Leaf,
};

export function Hero() {
  const { hero, perks } = siteSettings;

  return (
    <section id="accueil" className="hero-scene overflow-hidden">
      <div className="shell flex flex-col gap-5 py-6 sm:py-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 lg:py-16">
        <div className="hero-rise max-w-xl lg:col-start-1 lg:row-start-1">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-berry sm:text-xs">
            {hero.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-[2.45rem] font-semibold leading-[0.98] text-ink sm:text-6xl lg:text-[4.4rem]">
            <span className="block">{hero.titleLine1}</span>
            <span className="mt-1 flex flex-wrap items-center gap-2">
              {hero.titleLine2}
              <Heart className="h-7 w-7 fill-[#e7a0ad] text-[#e7a0ad] sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
          </h1>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-soft sm:text-lg">
            {hero.subtitle}
          </p>
        </div>

        <div className="relative mx-auto w-[min(100%,520px)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none">
          <p className="pointer-events-none absolute right-3 top-3 z-10 max-w-[7.5rem] text-right font-script text-[1.55rem] leading-none text-berry drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] sm:max-w-none sm:text-4xl lg:-right-2 lg:-top-6">
            {hero.script.includes(" en ") ? (
              <>
                {hero.script.split(" en ")[0]}
                <span className="block">en {hero.script.split(" en ")[1]}</span>
              </>
            ) : (
              hero.script
            )}
          </p>
          <div className="photo-frame relative -mx-1 aspect-[5/4] shadow-[0_24px_50px_rgba(176,80,104,0.16)] sm:mx-0 sm:aspect-square">
            <Image
              src="/images/drip.jpg"
              alt="Grand gâteau rose au glaçage nacré, couronné de macarons"
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 94vw, 520px"
              className="object-cover object-[center_45%]"
            />
            <span className="photo-glow" />
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappHref(quickOrderMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-berry sm:order-2"
            >
              <WhatsAppGlyph className="h-5 w-5" />
              {hero.whatsappLabel}
            </a>
            <Link href="/#creations" className="btn-soft sm:order-1">
              {hero.creationsLabel}
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
            {perks.map((perk) => {
              const Icon = icons[perk.icon];
              return (
                <li key={perk.title} className="text-center sm:text-left">
                  <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-berry shadow-sm sm:mx-0">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="block text-[0.68rem] leading-snug text-ink-soft sm:text-sm">
                    {perk.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
