import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { formatFromPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const href = product.available ? `/commander?produit=${product.id}` : "/contact";

  return (
    <article className="h-full">
      <Link href={href} className="photo-card flex h-full flex-col rounded-[1.7rem] bg-foam">
        <div className="photo-frame aspect-[5/4] rounded-b-none">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 768px) 82vw, 280px"
            className="object-cover"
          />
          <span className="photo-glow" />
        </div>
        <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
          <h3 className="font-display text-[1.65rem] leading-none text-ink">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.description}</p>
          <p className="mt-3 text-[0.95rem] font-medium text-berry">
            {product.available ? formatFromPrice(product.priceFrom) : "Bientôt de retour"}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-berry">
            Commander
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
