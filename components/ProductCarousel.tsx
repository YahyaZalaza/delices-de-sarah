import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { siteSettings } from "@/data/siteSettings";
import { CreationsDesktop } from "@/components/CreationsDesktop";
import { CreationsMobile } from "@/components/CreationsMobile";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export function ProductCarousel() {
  const { creations } = siteSettings;

  return (
    <section
      id="creations"
      className="bg-foam py-14 sm:py-20 max-md:bg-transparent max-md:py-0 min-[1100px]:bg-transparent min-[1100px]:py-0"
    >
      <CreationsMobile />
      <div className="max-md:hidden min-[1100px]:hidden">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">{creations.title}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{creations.subtitle}</p>
            </Reveal>
            <Link href="/creations" className="inline-flex items-center gap-1 text-sm font-medium text-berry">
              {creations.seeAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative mt-7">
          <p className="shell mb-3 text-xs uppercase tracking-[0.16em] text-berry/80 md:hidden">
            Glissez pour découvrir
          </p>
          <div className="carousel carousel-desktop cols-4 px-5 md:mx-auto md:w-[min(1120px,calc(100%-2.5rem))] md:px-0">
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-[min(82vw,340px)] shrink-0 md:w-auto">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <CreationsDesktop />
    </section>
  );
}
