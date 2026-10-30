import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteSettings } from "@/data/siteSettings";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gâteaux personnalisés",
  description:
    "Gâteaux uniques pour anniversaires, mariages, fêtes religieuses et tous les événements à Médine.",
};

export default function CustomCakesPage() {
  const { custom } = siteSettings;

  return (
    <>
      <PageHero
        title={custom.title}
        subtitle={`${custom.lead} ${custom.text}`}
        image="/images/custom-cake.jpg"
        alt="Gâteau blanc et rose décoré de fleurs"
      />
      <section className="shell grid items-center gap-8 py-12 lg:grid-cols-2">
        <div className="photo-frame relative aspect-[4/5] sm:aspect-[5/4]">
          <Image
            src="/images/drip.jpg"
            alt="Gâteau rose aux macarons"
            fill
            sizes="(max-width: 1024px) 92vw, 520px"
            className="object-cover"
          />
          <span className="photo-glow" />
        </div>
        <div>
          <p className="font-script text-4xl text-berry">{custom.script}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{custom.text}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Dites le parfum, les couleurs, le nombre d’invités et la date. Le devis revient sur WhatsApp, sans paiement en ligne.
          </p>
          <Link href="/commander?produit=gateau-personnalise" className="btn-berry mt-6">
            {custom.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
