import Image from "next/image";
import { Heart, Truck } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { TitleArrive } from "@/components/TitleArrive";

/** Visuels et textes propres à la version ordinateur. Les titres suivent siteSettings.steps. */
const desktopShots = [
  {
    image: "/images/order-step-1.jpg",
    alt: "Part de gâteau au chocolat, truffes et chocolat blanc",
  },
  {
    image: "/images/order-step-2.jpg",
    alt: "Agenda ouvert, stylo et tasse de café sur un linge crème",
  },
  {
    image: "/images/order-step-3.jpg",
    alt: "Enveloppe chocolat fermée par un cachet cœur doré",
  },
  {
    image: "/images/order-step-4.jpg",
    alt: "Boîte rose poudré ruban chocolat, Les Délices de Sarah",
  },
] as const;

const desktopText: Partial<Record<number, string>> = {
  1: "Parfum, occasion, quantité, couleurs, détails souhaités.",
};

const script = "En quelques étapes";

function Flourish() {
  return (
    <div className="mb-2 flex items-center gap-3 text-[#C4A27A]" aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C4A27A]" />
      <Heart className="h-3.5 w-3.5 fill-[#C9A27A] text-[#C9A27A]" />
      <span className="h-px w-20 bg-gradient-to-r from-[#C4A27A] via-[#E8C9A4] to-transparent" />
      <svg viewBox="0 0 70 22" className="h-4 w-12 text-[#D7B48A]">
        <path
          d="M2 14c7-10 16-10 22-1s12 11 22 1 14-9 22-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function CornerLeaf({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M8 50c12-2 22-12 28-28 2 14 8 24 22 30-16 2-32 2-50-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M22 44c6-8 10-16 12-24" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function OrderStepsDesktop() {
  const { order, steps } = siteSettings;

  return (
    <div className="order-scene relative hidden overflow-hidden min-[1100px]:block">
      <Image
        src="/images/order-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_46%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,246,240,0.42)_0%,rgba(255,246,240,0.08)_46%,transparent_72%)]" />

      <div className="relative mx-auto w-full max-w-[1380px] px-8 pb-16 pt-14 xl:pb-20 xl:pt-16">
        <div className="relative">
          <div className="order-script pointer-events-none absolute right-[17%] top-1 z-10 text-right">
            <div className="-rotate-6">
              <p className="script-gold font-script text-[clamp(2.5rem,2.9vw,3.25rem)] leading-none">
                {script}
              </p>
              <Heart
                className="ml-auto mt-1 h-4 w-4 fill-[#B8862F] text-[#B8862F]"
                aria-hidden="true"
              />
              <svg viewBox="0 0 86 28" className="ml-auto mt-0.5 h-5 w-16 text-[#C3923E]" aria-hidden="true">
                <path
                  d="M4 8c10 16 22 16 32 2s18-14 28-2 12 14 18 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
          <div className="max-w-[46rem]">
            <div className="order-in">
              <Flourish />
            </div>
            <h2 className="font-display text-[clamp(4.15rem,5.15vw,6.15rem)] font-bold leading-[0.9] tracking-[-0.03em]">
              <TitleArrive from="left" className="block">
                <span className="order-choc">{order.title}</span>
              </TitleArrive>
            </h2>
            <p className="order-in-sub mt-3 text-[clamp(1.45rem,1.7vw,1.85rem)] font-medium leading-snug text-[#8A5848]">
              {order.subtitle}
            </p>
          </div>
        </div>

        <ol className="mt-9 grid grid-cols-4 items-stretch gap-4 xl:gap-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="order-rise h-full"
              style={{ animationDelay: `${0.18 + index * 0.1}s` }}
            >
              <article className="order-card">
                {index === 0 ? (
                  <CornerLeaf className="pointer-events-none absolute bottom-4 left-3 h-12 w-12 text-[#E4CDB8]/80" />
                ) : null}
                {index === 2 ? (
                  <CornerLeaf className="pointer-events-none absolute bottom-5 right-3 h-11 w-11 rotate-12 text-[#E4CDB8]/70" />
                ) : null}

                <div className="relative">
                  <span className="order-frame">
                    <Image
                      src={desktopShots[index].image}
                      alt={desktopShots[index].alt}
                      fill
                      sizes="180px"
                      className="order-photo object-cover"
                    />
                  </span>
                  <span className="order-badge">{index + 1}</span>
                </div>

                <h3 className="order-step-title">{step.title}</h3>
                <Heart
                  className="mt-2 h-3.5 w-3.5 fill-[#E7C4B0] text-[#E7C4B0]"
                  aria-hidden="true"
                />
                <p className="mt-2 max-w-[16rem] text-[1.02rem] font-medium leading-relaxed text-[#8A5848]">
                  {desktopText[index] ?? step.text}
                </p>

                {index === 3 ? (
                  <Truck
                    className="absolute bottom-4 right-4 h-7 w-7 text-[#A97A5D]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
