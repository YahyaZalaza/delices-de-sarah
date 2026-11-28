import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import { TitleArrive } from "@/components/TitleArrive";

/** Textes et visuel de la version ordinateur. La version mobile garde deliverySettings. */
const desktop = {
  title: "À Médine",
  intro: "Commandez vos pâtisseries à Médine.",
  cta: "Commander",
  href: "/commander",
  image: "/images/medina-cake.jpg",
  alt: "Layer cake chocolat et vanille, cookies et brownies",
  pickup: {
    title: "Retrait",
    text: "Vous venez récupérer votre commande au point de retrait convenu à Médine. Nous vous contactons dès que votre commande est prête.",
  },
  delivery: {
    title: "Livraison à Médine",
    text: "Indiquez votre adresse lors de la commande. Nous assurons la livraison à Médine avec soin, dans les meilleurs délais, pour que vos pâtisseries arrivent en parfait état.",
  },
};

const cards = [
  { ...desktop.pickup, icon: MapPin },
  { ...desktop.delivery, icon: Truck },
] as const;

export function DeliveryDesktop() {
  return (
    <div className="medina-scene relative hidden overflow-hidden min-[1100px]:block">
      <Image
        src="/images/medina-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_42%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,246,244,0.28)_0%,rgba(255,246,244,0.05)_46%,rgba(255,244,240,0.12)_100%)]" />

      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-10 px-8 py-16 min-[1100px]:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] xl:gap-14 xl:py-20">
        <div className="medina-photo-in">
          <div className="medina-frame relative aspect-[1/1]">
            <Image
              src={desktop.image}
              alt={desktop.alt}
              fill
              sizes="(min-width: 1100px) 46vw, 100vw"
              className="medina-photo object-cover object-[center_42%]"
            />
          </div>
        </div>

        <div>
          <h2 className="relative inline-block font-display text-[clamp(4.35rem,5.3vw,6rem)] font-bold leading-[0.9] tracking-[-0.03em]">
            <TitleArrive from="right" className="block">
              <span className="medina-choc">{desktop.title}</span>
            </TitleArrive>
            <span
              className="pointer-events-none absolute bottom-[0.04em] left-[0.04em] h-px w-[0.62em] rounded-full bg-[#c98980]"
              aria-hidden="true"
            />
          </h2>
          <p className="medina-in mt-4 text-[clamp(1.28rem,1.45vw,1.55rem)] font-medium leading-snug text-[#7A5348]">
            {desktop.intro}
          </p>

          <div className="mt-7 grid grid-cols-2 items-stretch gap-4">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="medina-rise h-full"
                  style={{ animationDelay: `${0.28 + index * 0.12}s` }}
                >
                  <article className="medina-card">
                    <span className="medina-icon">
                      <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[1.72rem] font-semibold leading-tight text-[#5C3330]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[1.02rem] font-medium leading-relaxed text-[#8A6358]">
                      {card.text}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="medina-cta-in mt-7">
            <Link href={desktop.href} className="medina-cta">
              {desktop.cta}
              <ArrowRight className="medina-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
