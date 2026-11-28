import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";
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

export function CreationsDesktop() {
  const { creations } = siteSettings;

  return (
    <div className="creations-desktop relative hidden overflow-hidden min-[1100px]:block">
      <Image
        src="/images/creations-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="relative mx-auto w-full max-w-[1360px] px-8 py-16 xl:px-8 xl:py-20">
        <div className="flex items-end justify-between gap-8">
          <div className="min-w-0">
            <p className="flex items-center gap-4 text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#C93658]">
              <span className="h-px w-16 bg-[#e7a3b6]" aria-hidden="true" />
              Des gâteaux uniques pour tous vos moments
            </p>
            <h2 className="mt-3 font-display text-[clamp(4.15rem,5.4vw,6.15rem)] font-bold leading-[0.88] tracking-[-0.03em]">
              <TitleArrive from="left">
                <span className="crea-choc">Nos</span>
              </TitleArrive>{" "}
              <TitleArrive from="right" delay={160} className="inline-flex items-center">
                <span className="crea-berry">créations</span>
                <Heart
                  className="ml-3 inline h-[0.38em] w-[0.38em] -translate-y-[0.08em] fill-[#E34F70] text-[#E34F70]"
                  aria-hidden="true"
                />
                <svg viewBox="0 0 78 28" className="ml-1 inline h-[0.28em] w-[0.72em] text-[#e7a0b0]" aria-hidden="true">
                  <path
                    d="M2 18c8-14 18-14 26-2s14 14 24 2 16-12 24-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </TitleArrive>
            </h2>
            <p className="mt-4 max-w-[38rem] text-[1.28rem] font-medium leading-snug text-[#56342F]">
              {creations.subtitle}
            </p>
          </div>
          <Link href="/creations" className="crea-see shrink-0">
            {creations.seeAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-11 grid grid-cols-4 items-stretch gap-4">
          {featuredProducts.map((product) => {
            const { first, rest } = splitName(product.name);
            const href = product.available ? `/commander?produit=${product.id}` : "/contact";
            return (
              <article key={product.id} className="crea-card h-full">
                <Link href={href} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.55rem]">
                    <Image
                      src={shots[product.id] ?? product.image}
                      alt={product.alt}
                      fill
                      sizes="25vw"
                      className="crea-photo object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
                    <h3 className="flex h-12 items-center gap-[0.28em] font-display text-[clamp(1.55rem,1.7vw,2rem)] font-bold leading-none tracking-[-0.03em] whitespace-nowrap">
                      <span className="crea-choc">{first}</span>
                      {rest ? <span className="crea-berry">{rest}</span> : null}
                      <Heart
                        className="h-[0.42em] w-[0.42em] shrink-0 fill-[#E34F70] text-[#E34F70]"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-2 min-h-[2.85rem] text-[0.95rem] leading-snug text-[#6d4b45]">
                      {blurbs[product.id] ?? product.description}
                    </p>
                    <p className="mt-3 text-[1.2rem] font-semibold text-[#C93658]">
                      {product.available ? formatFromPrice(product.priceFrom) : "Bientôt de retour"}
                    </p>
                    <span className="crea-order mt-4">
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Commander</span>
                      <ArrowRight className="ml-auto h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
