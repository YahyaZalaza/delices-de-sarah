import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { OrderForm } from "@/components/OrderForm";

export const metadata: Metadata = {
  title: "Commander",
  description:
    "Préparez votre demande de gâteau ou de pâtisserie. Le message part sur WhatsApp, sans paiement en ligne.",
};

export default function CommanderPage() {
  return (
    <>
      <PageHero
        title="Commander"
        subtitle="Quelques détails suffisent. Votre demande s’ouvre dans WhatsApp, prête à être envoyée."
        image="/images/cookies.jpg"
        alt="Cookies aux pépites de chocolat"
      />
      <section className="shell py-10 sm:py-14">
        <Suspense fallback={<p className="text-ink-soft">Préparation du formulaire…</p>}>
          <OrderForm />
        </Suspense>
      </section>
    </>
  );
}
