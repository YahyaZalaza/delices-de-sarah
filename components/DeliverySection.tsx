import Image from "next/image";
import Link from "next/link";
import { MapPin, Truck } from "lucide-react";
import { deliverySettings } from "@/data/deliverySettings";
import { Reveal } from "@/components/Reveal";
import { DeliveryDesktop } from "@/components/DeliveryDesktop";

export function DeliverySection() {
  return (
    <section className="bg-cream py-14 sm:py-20 min-[1100px]:bg-transparent min-[1100px]:py-0">
      <div className="shell grid items-center gap-8 min-[1100px]:hidden lg:grid-cols-[0.9fr_1.1fr]">
        <div className="photo-frame relative aspect-[4/5] sm:aspect-[5/4]">
          <Image
            src="/images/hero.jpg"
            alt="Gâteau à la crème et aux fruits rouges"
            fill
            sizes="(max-width: 1024px) 92vw, 480px"
            className="object-cover"
          />
          <span className="photo-glow" />
        </div>
        <div>
          <Reveal>
            <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">
              {deliverySettings.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {deliverySettings.intro}
            </p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="rounded-[1.5rem] bg-foam p-5 shadow-[0_10px_28px_rgba(140,70,85,0.06)]">
              <MapPin className="h-5 w-5 text-berry" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl text-ink">{deliverySettings.pickup.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{deliverySettings.pickup.text}</p>
            </article>
            <article className="rounded-[1.5rem] bg-foam p-5 shadow-[0_10px_28px_rgba(140,70,85,0.06)]">
              <Truck className="h-5 w-5 text-berry" aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl text-ink">{deliverySettings.delivery.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{deliverySettings.delivery.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {deliverySettings.delivery.zones.map((zone) => (
                  <li key={zone} className="rounded-full bg-blush px-3 py-1 text-xs text-berry-deep">
                    {zone}
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <Link href="/commander" className="btn-berry mt-6">
            {deliverySettings.cta}
          </Link>
        </div>
      </div>
      <DeliveryDesktop />
    </section>
  );
}
