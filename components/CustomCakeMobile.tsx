"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, FileText, Heart } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { TitleArrive } from "@/components/TitleArrive";

function accentCopy(text: string) {
  const phrases = ["Anniversaires, mariages, fêtes religieuses", "gâteau de vos rêves"];
  const parts = text.split(new RegExp(`(${phrases.join("|")})`, "g"));
  return parts.map((part, index) =>
    phrases.includes(part) ? (
      <span key={`${part}-${index}`} className="gateau-m-accent">
        {part}
      </span>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

export function CustomCakeMobile() {
  const root = useRef<HTMLDivElement>(null);
  const { custom } = siteSettings;
  const lead = custom.lead.replace(/\.\s*$/, " !");
  const [scriptFirst, ...scriptRest] = custom.script.split(" en ");

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.add("is-in");
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gateau-m md:hidden">
      <div
        className="h-5"
        aria-hidden="true"
        style={{
          background: "linear-gradient(180deg, #FFF4DF 0%, #FCE7C7 50%, #F8D8B6 100%)",
        }}
      />

      <div
        ref={root}
        className="gateau-m-body relative overflow-hidden"
        style={{
          minHeight: "calc(158vw + 82px)",
          // Same powder-rose as the photo top — fills above the single natural drip
          background:
            "linear-gradient(180deg, #fbb9ac 0%, #fbc2b8 45%, #fbc2b8 100%)",
        }}
      >
        {/*
          Single original scene (one chocolate drip). Soft tip baked into
          the asset so it meets the powder-rose wash without a hard cut
          or a second drip. Framing = top:82 + object-position 12%.
        */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <Image
            src="/images/custom-cake-mobile-clean.jpg"
            alt=""
            width={720}
            height={1280}
            sizes="100vw"
            className="absolute left-0 w-full max-w-none h-auto"
            style={{ top: "calc(82px - 2.373vw)" }}
            priority
          />
        </div>

        <div className="relative z-10 px-4 pt-5 pb-2">
          <p className="gateau-m-eyebrow flex items-center justify-center gap-2 text-center font-semibold uppercase text-[#C93658]">
            <span className="h-px w-8 shrink-0 bg-[#e7a3b6]" aria-hidden="true" />
            <span style={{ fontSize: "clamp(0.52rem, 2.55vw, 0.68rem)", letterSpacing: "0.14em" }}>
              Un gâteau unique pour tous vos moments
            </span>
          </p>

          <div className="relative mt-2">
            <p
              className="gateau-m-script script-gold pointer-events-none absolute top-[-0.55rem] right-0 z-10 text-right font-script leading-[0.95]"
              aria-hidden="true"
            >
              {scriptFirst}
              <span className="script-gold mt-0.5 block">
                en {scriptRest.join(" en ")}
                <Heart
                  className="ml-1 inline h-[0.55em] w-[0.55em] -translate-y-[0.08em] fill-[#B8862F] text-[#B8862F]"
                  aria-hidden="true"
                />
              </span>
              <svg
                viewBox="0 0 78 28"
                className="ml-auto mt-0.5 block h-[0.55em] w-[1.55em] text-[#c9a04a]"
                aria-hidden="true"
              >
                <path
                  d="M2 18c8-14 18-14 26-2s14 14 24 2 16-12 24-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </p>

            <h2
              className="gateau-m-title text-center font-display font-bold leading-[0.9] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.42rem, 11.1vw, 3.28rem)" }}
            >
              <span className="relative inline-block">
                <TitleArrive from="left" className="inline-block">
                  <span className="crea-choc whitespace-nowrap">Gâteaux</span>
                </TitleArrive>
                <Heart
                  className="gateau-m-heart pointer-events-none absolute top-[0.18em] left-[calc(100%+0.14em)] h-[0.34em] w-[0.34em] fill-[#E34F70] text-[#E34F70]"
                  aria-hidden="true"
                />
              </span>
              <TitleArrive from="right" delay={160} className="mt-1 block">
                <span className="crea-berry relative inline-block whitespace-nowrap">
                  personnalisés
                  <span
                    className="absolute -bottom-[0.04em] left-[2%] h-[0.07em] w-[82%] rounded-full"
                    style={{
                      background: "linear-gradient(90deg, #e7a0b0 0%, #c93658 55%, transparent 100%)",
                    }}
                    aria-hidden="true"
                  />
                </span>
              </TitleArrive>
            </h2>
          </div>

          <p className="gateau-m-lead mt-4 text-center font-display font-bold leading-snug text-[#5A332B]">
            {lead}
            <span
              className="mx-auto mt-2 block h-[2px] w-16 rounded-full"
              style={{ background: "linear-gradient(90deg, transparent, #e7a3b6 20%, #c93658 50%, #e7a3b6 80%, transparent)" }}
              aria-hidden="true"
            />
          </p>

          <p className="gateau-m-copy mx-auto mt-3 max-w-[21.5rem] text-center text-[0.95rem] font-medium leading-[1.45] text-[#6a463a]">
            {accentCopy(custom.text)}
          </p>

          <div className="gateau-m-cta mt-4 flex justify-center">
            <Link href="/commander?produit=gateau-personnalise" className="gateau-m-btn">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{custom.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="gateau-m-stage relative z-[1]" style={{ minHeight: "96vw" }} aria-hidden="true" />
      </div>
    </div>
  );
}
