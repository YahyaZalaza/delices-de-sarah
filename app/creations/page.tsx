import type { Metadata } from "next";
import { products } from "@/data/products";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Nos créations",
  description: "Layer cakes, cupcakes, cookies, macarons et gâteaux personnalisés, faits maison à Médine.",
};

export default function CreationsPage() {
  return (
    <>
      <PageHero
        title="Nos créations"
        subtitle="Toutes les gourmandises sont faites maison. Touchez une carte pour préparer votre commande."
        image="/images/cake-berry.jpg"
        alt="Cupcakes roses à la fraise"
      />
      <section className="shell grid gap-4 py-10 sm:grid-cols-2 sm:py-14 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}
