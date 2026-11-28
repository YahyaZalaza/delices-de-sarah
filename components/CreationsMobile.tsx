"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { siteSettings } from "@/data/siteSettings";
import { formatFromPrice } from "@/lib/format";
import { TitleArrive } from "@/components/TitleArrive";

const shots: Record<string, string> = {
  "layer-cake": "/images/creations-layer.jpg",
  "box-cupcakes": "/images/creations-cupcakes.jpg",
  cookies: "/images/creations-cookies.jpg",
  "tiramisu-fraise": "/images/creations-tiramisu.jpg",
};

const blurbs: Record<string, string> = {
  "layer-cake": "Gâteaux personnalisés, crème légère et fruits frais.",
  "box-cupcakes": "Assortiment de saveurs gourmandes pour toutes vos occasions.",
  cookies: "Cookies moelleux à l’extérieur, fondants à l’intérieur.",
  "tiramisu-fraise": "Une douceur fraîche et légère pour toutes vos envies.",
};

function splitName(name: string) {
  const [first, ...rest] = name.split(" ");
  return { first, rest: rest.join(" ") };
}

export function CreationsMobile() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { creations } = siteSettings;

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

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      const cards = [...el.children] as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, index) => {
        const mid = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(mid - center);
        if (distance < bestDist) {
          bestDist = distance;
          best = index;
        }
      });
      setActive(best);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (index: number) => {
    const el = scroller.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="crea-m md:hidden">
      <div
        className="h-12"
        aria-hidden="true"
        style={{
          background: "linear-gradient(180deg, #FFF4DF 0%, #FCE7C7 45%, #F8D8B6 100%)",
        }}
      />

      <div ref={root} className="crea-m-body relative overflow-hidden pb-8 pt-5">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0" style={{ background: "#fde8ec" }} />
          {(
            [
              {
                inset: "0 auto auto 0",
                position: "left top",
                mask: "radial-gradient(circle at 0% 0%, #000 42%, transparent 76%)",
              },
              {
                inset: "0 0 auto auto",
                position: "right top",
                mask: "radial-gradient(circle at 100% 0%, #000 42%, transparent 76%)",
              },
              {
                inset: "auto auto 0 0",
                position: "left bottom",
                mask: "radial-gradient(circle at 0% 100%, #000 46%, transparent 78%)",
              },
              {
                inset: "auto 0 0 auto",
                position: "right bottom",
                mask: "radial-gradient(circle at 100% 100%, #000 46%, transparent 78%)",
              },
            ] as const
          ).map((corner) => (
            <div
              key={corner.position}
              className="absolute h-[32%] w-[62%]"
              style={{
                inset: corner.inset,
                backgroundImage: "url(/images/creations-bg.jpg)",
                backgroundRepeat: "no-repeat",
                backgroundSize: "230% auto",
                backgroundPosition: corner.position,
                WebkitMaskImage: corner.mask,
                maskImage: corner.mask,
              }}
            />
          ))}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(255,247,248,0.94) 0%, rgba(255,244,246,0.72) 46%, rgba(253,232,236,0.18) 72%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-4"
            style={{ background: "linear-gradient(180deg, #F8D8B6 0%, rgba(248,216,182,0) 100%)" }}
          />
        </div>

        <div className="relative px-4">
          <p
            className="crea-m-eyebrow flex items-center justify-center gap-2 text-center font-semibold uppercase text-[#C93658]"
            style={{
              flexWrap: "nowrap",
              whiteSpace: "nowrap",
              fontSize: "clamp(0.48rem, 2.4vw, 0.6rem)",
              letterSpacing: "0.08em",
            }}
          >
            <span className="h-px w-5 shrink-0 bg-[#e7a3b6]" aria-hidden="true" />
            <span>Des gâteaux uniques pour tous vos moments</span>
            <span className="h-px w-5 shrink-0 bg-[#e7a3b6]" aria-hidden="true" />
          </p>

          <h2 className="crea-m-title mt-2 text-center font-display text-[clamp(2.65rem,11.2vw,3.3rem)] font-bold leading-[0.88] tracking-[-0.03em]">
            <TitleArrive from="left" className="inline-block">
              <span className="crea-choc">Nos</span>
            </TitleArrive>{" "}
            <TitleArrive from="right" delay={160} className="relative inline-block">
              <span className="crea-berry">créations</span>
              <svg
                className="pointer-events-none absolute top-[0.12em] left-[calc(100%+0.12em)] h-[0.42em] w-[0.42em]"
                viewBox="0 0 24 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12.1 19.4c-3.2-2.4-7.4-5.4-7.4-9.3 0-2.3 1.6-4 3.8-4 1.4 0 2.3.7 3.1 1.8.8-1.3 1.9-1.8 3.3-1.8 2.2 0 4 1.7 4 4.2 0 3.8-4 6.7-6.8 9.1z"
                  stroke="#E34F70"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </TitleArrive>
          </h2>

          <p className="crea-m-lead mx-auto mt-3 max-w-[22rem] text-center text-[0.98rem] leading-snug font-medium text-[#5c3a34]">
            {creations.subtitle}
          </p>

          <div className="crea-m-see mt-4 flex justify-center">
            <Link href="/creations" className="crea-m-see-btn">
              {creations.seeAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="crea-m-stage relative mt-5">
          <button
            type="button"
            className="crea-m-arrow absolute top-[38%] left-1.5 z-10"
            aria-label="Création précédente"
            disabled={active === 0}
            onClick={() => go(active - 1)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="crea-m-arrow absolute top-[38%] right-1.5 z-10"
            aria-label="Création suivante"
            disabled={active === featuredProducts.length - 1}
            onClick={() => go(active + 1)}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            ref={scroller}
            className="crea-m-track flex gap-3 overflow-x-auto pb-1"
            style={{ paddingInline: "12vw", scrollPaddingInline: "12vw" }}
            role="region"
            aria-roledescription="carrousel"
            aria-label="Nos créations"
          >
            {featuredProducts.map((product, index) => {
              const { first, rest } = splitName(product.name);
              const href = product.available ? `/commander?produit=${product.id}` : "/contact";
              return (
                <article
                  key={product.id}
                  data-crea-card
                  className={`crea-m-slide shrink-0 ${index === active ? "is-active" : ""}`}
                  style={{ flex: "0 0 76vw", width: "76vw", scrollSnapAlign: "center" }}
                >
                  <Link href={href} className="crea-m-card flex h-full flex-col">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-t-[1.45rem]">
                      <Image
                        src={shots[product.id] ?? product.image}
                        alt={product.alt}
                        fill
                        sizes="78vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-3.5 pt-3.5 pb-3.5">
                      <h3 className="crea-m-name flex items-center gap-[0.22em] font-display font-bold leading-none tracking-[-0.03em]">
                        <span className="crea-choc">{first}</span>
                        {rest ? <span className="crea-berry">{rest}</span> : null}
                        <Heart
                          className="h-[0.42em] w-[0.42em] shrink-0 fill-[#E34F70] text-[#E34F70]"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="mt-2 text-[0.9rem] leading-snug text-[#6d4b45]">
                        {blurbs[product.id] ?? product.description}
                      </p>
                      <p className="crea-m-price mt-3">
                        {product.available ? formatFromPrice(product.priceFrom) : "Bientôt de retour"}
                      </p>
                      <span className="crea-m-order mt-3">
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Commander</span>
                        <ArrowRight className="ml-auto h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            {featuredProducts.map((product, index) => (
              <button
                key={product.id}
                type="button"
                aria-label={product.name}
                aria-current={index === active ? "true" : undefined}
                onClick={() => go(index)}
                className={`crea-m-dot rounded-full ${index === active ? "is-active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
