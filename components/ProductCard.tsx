import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { formatFromPrice } from "@/lib/format";

export function ProductCard({
  product,
  frameClass = "",
  refined = false,
}: {
  product: Product;
  frameClass?: string;
  refined?: boolean;
}) {
  const href = product.available ? `/commander?produit=${product.id}` : "/contact";

  return (
    <article className="h-full">
      <Link
        href={href}
        className={`photo-card flex h-full flex-col rounded-[1.7rem] bg-foam ${
          refined
            ? "min-[1100px]:overflow-hidden min-[1100px]:rounded-[1.6rem] min-[1100px]:bg-white min-[1100px]:shadow-[0_16px_36px_rgba(120,64,78,0.08)] min-[1100px]:ring-1 min-[1100px]:ring-white"
            : ""
        }`}
      >
        <div className="photo-frame aspect-[5/4] w-full rounded-b-none">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 768px) 82vw, (max-width: 1100px) 46vw, 280px"
            className={`object-cover object-center ${frameClass}`}
          />
          <span className="photo-glow" />
        </div>
        <div
          className={`flex flex-1 flex-col px-4 pb-4 pt-3.5 ${
            refined ? "min-[1100px]:px-5 min-[1100px]:pb-5 min-[1100px]:pt-4" : ""
          }`}
        >
          <h3
            className={`font-display text-[1.65rem] leading-none text-ink ${
              refined
                ? "min-[1100px]:text-[1.85rem] min-[1100px]:font-semibold min-[1100px]:leading-tight min-[1100px]:text-[#3F211E]"
                : ""
            }`}
          >
            {product.name}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed text-ink-soft ${
              refined ? "min-[1100px]:text-[0.98rem] min-[1100px]:text-[#6a463f]" : ""
            }`}
          >
            {product.description}
          </p>
          <div className={`mt-3 flex flex-col ${refined ? "min-[1100px]:mt-auto min-[1100px]:pt-4" : ""}`}>
            <p
              className={`text-[0.95rem] font-medium text-berry ${
                refined ? "min-[1100px]:text-[1.12rem] min-[1100px]:font-semibold min-[1100px]:text-[#B92148]" : ""
              }`}
            >
              {product.available ? formatFromPrice(product.priceFrom) : "Bientôt de retour"}
            </p>
            <span
              className={`order-link mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-berry ${
                refined ? "min-[1100px]:text-[1.02rem] min-[1100px]:font-semibold min-[1100px]:text-[#A8173A]" : ""
              }`}
            >
              Commander
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
