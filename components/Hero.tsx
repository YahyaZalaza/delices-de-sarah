import type { CSSProperties } from "react";
import { TitleArrive } from "@/components/TitleArrive";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, Heart, House, Leaf, Truck } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

const icons = {
  home: House,
  heart: Heart,
  leaf: Leaf,
  truck: Truck,
};

export function Hero() {
  const { hero, perks } = siteSettings;
  const whatsapp = whatsappHref(quickOrderMessage());

  return (
    <section id="accueil" className="hero-scene relative overflow-hidden max-md:-mt-[var(--header-h)] lg:-mt-[6.25rem] lg:min-h-[100svh]">
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <Image
          src="/images/hero-desktop.jpg"
          alt=""
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-[42%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,247,244,0.78)_0%,rgba(255,244,242,0.42)_24%,rgba(255,244,242,0.12)_42%,transparent_58%)]" />
      </div>

      <div className="hero-mobile relative flex min-h-[100svh] flex-col overflow-hidden md:hidden">
        <div
          className="pointer-events-none absolute inset-x-0 h-full"
          style={{ top: "5%" }}
          aria-hidden="true"
        >
          <Image
            src="/images/hero-mobile-chocolat.jpg"
            alt="Layer cake, cookies au chocolat, macarons et tartelettes"
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 85%" }}
          />
        </div>

        <div className="relative z-10 px-4 pt-[calc(var(--header-h)+0.15rem)]">
          <p className="hero-in-eyebrow whitespace-nowrap text-center text-[clamp(0.48rem,2.35vw,0.68rem)] font-semibold uppercase tracking-[0.08em] text-[#C93658]">
            {hero.eyebrow}
          </p>
          <h1 className="mt-1 text-center font-display text-[clamp(2.02rem,8.5vw,2.65rem)] font-bold leading-[0.98] tracking-[-0.025em]">
            <TitleArrive from="left" className="block">
              <span className="hero-m-choc block">{hero.titleLine1}</span>
            </TitleArrive>
            <span className="relative mt-0.5 inline-block">
              <TitleArrive from="right" delay={460}>
                <span className="hero-m-berry inline-block">{hero.titleLine2}</span>
              </TitleArrive>
              <svg
                className="pointer-events-none absolute top-[0.18em] left-[calc(100%+0.22em)] h-[0.58em] w-[0.58em]"
                viewBox="0 0 24 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.1 19.4c-3.2-2.4-7.4-5.4-7.4-9.3 0-2.3 1.6-4 3.8-4 1.4 0 2.3.7 3.1 1.8.8-1.3 1.9-1.8 3.3-1.8 2.2 0 4 1.7 4 4.2 0 3.8-4 6.7-6.8 9.1z"
                  stroke="#C6A56A"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>
          <p
            className="hero-m-lead hero-in-up mt-2"
            style={{
              fontFamily: "var(--font-lead), Georgia, serif",
              fontSize: "1rem",
              fontWeight: 600,
              lineHeight: 1.45,
              letterSpacing: "0.004em",
              textAlign: "left",
              color: "#765044",
              backgroundImage:
                "linear-gradient(100deg, #6e4c40 0%, #765044 38%, #8a6354 48%, #a88474 50%, #765044 54%, #6a463a 100%)",
              backgroundSize: "220% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {hero.subtitle}
          </p>
          <div className="hero-in-buttons mt-6 flex flex-col gap-2">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-berry hero-m-berry-btn">
              <WhatsAppGlyph className="h-4 w-4" />
              {hero.whatsappLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href="/#creations" className="btn-soft hero-m-soft-btn">
              <Cake className="h-4 w-4" aria-hidden="true" />
              {hero.creationsLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="hero-m-perks" style={{ marginTop: 20, marginBottom: -22 }}>
            {perks.map((perk, index) => {
              const Icon = icons[perk.icon];
              const title = perk.icon === "truck" ? "Médine" : perk.title;
              return (
                <li key={perk.title} className="hero-in-perk" style={{ "--perk-i": index } as CSSProperties}>
                  <span className="hero-m-icon" style={{ color: "#D83A62" }}>
                    <Icon className="h-6 w-6" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                  <span
                    className="hero-m-perk-label"
                    style={{ color: "#5A332B", fontSize: "0.8rem", fontWeight: 600, lineHeight: 1.25 }}
                  >
                    {title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero-mobile-stage relative z-[1] min-h-[46vh] flex-1" aria-hidden="true" />
      </div>

      <div className="shell relative hidden flex-col gap-5 py-6 sm:py-10 md:flex lg:hidden">
        <div className="hero-rise max-w-xl">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-berry sm:text-xs">
            {hero.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-[2.45rem] font-semibold leading-[0.98] text-ink sm:text-6xl">
            <span className="block">{hero.titleLine1}</span>
            <span className="mt-1 flex flex-wrap items-center gap-2">
              {hero.titleLine2}
              <Heart className="h-7 w-7 fill-[#e7a0ad] text-[#e7a0ad]" aria-hidden="true" />
            </span>
          </h1>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink-soft sm:text-lg">{hero.subtitle}</p>
        </div>

        <div className="relative mx-auto w-[min(100%,520px)]">
          <p className="pointer-events-none absolute right-3 top-3 z-10 max-w-[7.5rem] text-right font-script text-[1.55rem] leading-none text-berry drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] sm:max-w-none sm:text-4xl">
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
              sizes="94vw"
              className="object-cover object-[center_45%]"
            />
            <span className="photo-glow" />
          </div>
        </div>

        <div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-berry">
              <WhatsAppGlyph className="h-5 w-5" />
              {hero.whatsappLabel}
            </a>
            <Link href="/#creations" className="btn-soft">
              {hero.creationsLabel}
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4">
            {perks.map((perk) => {
              const Icon = icons[perk.icon];
              return (
                <li key={perk.title} className="text-center">
                  <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-berry shadow-sm">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="block whitespace-pre-line text-[0.72rem] leading-snug text-ink-soft">
                    {perk.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto hidden min-h-[100svh] w-full max-w-[1500px] flex-col justify-center px-10 pb-24 pt-[8.75rem] xl:px-16 lg:flex">
        <div className="w-max max-w-[min(72rem,68%)]">
          <p className="hero-in-eyebrow text-[0.92rem] font-semibold uppercase tracking-[0.26em] text-[#C93658]">
            {hero.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[clamp(4rem,5vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.02em]">
            <TitleArrive from="left" className="block">
              <span className="hero-choc block whitespace-nowrap">{hero.titleLine1}</span>
            </TitleArrive>
            <span className="mt-1 flex items-center gap-4 whitespace-nowrap">
              <TitleArrive from="right" delay={160}>
                <span className="hero-berry-ink">{hero.titleLine2}</span>
              </TitleArrive>
              <Heart className="hero-in-heart h-[0.38em] w-[0.38em] fill-[#E34F70] text-[#E34F70]" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-in-up mt-6 max-w-[34rem] text-[clamp(1.25rem,1.35vw,1.5rem)] font-semibold leading-[1.5] text-[#56342F]">
            Des <span className="text-[#3F211E]">gâteaux</span>, <span className="text-[#3F211E]">pâtisseries</span> et{" "}
            <span className="text-[#3F211E]">douceurs</span> faits maison pour vos anniversaires, vos événements et tous
            vos <span className="text-[#3F211E]">moments gourmands</span>.
          </p>
          <div className="hero-in-buttons mt-7 flex flex-wrap items-center gap-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-berry hero-cta">
              <WhatsAppGlyph className="h-6 w-6" />
              {hero.whatsappLabel}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <Link href="/#creations" className="btn-soft hero-cta">
              <Cake className="h-5 w-5" aria-hidden="true" />
              {hero.creationsLabel}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-7 flex w-max max-w-full items-stretch gap-3">
            {perks.map((perk, index) => {
              const Icon = icons[perk.icon];
              return (
                <li
                  key={perk.title}
                  className="hero-perk hero-in-perk flex items-center gap-3 rounded-2xl bg-white/35 px-3.5 py-2.5 ring-1 ring-white/70 backdrop-blur-[6px]"
                  style={{ "--perk-i": index } as CSSProperties}
                >
                  <Icon className="h-8 w-8 shrink-0 text-[#C93658]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="whitespace-pre-line text-[1.02rem] font-semibold leading-snug text-[#56342F]">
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
