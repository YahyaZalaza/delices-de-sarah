import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactBand } from "@/components/ContactBand";
import { DeliverySection } from "@/components/DeliverySection";
import { siteSettings } from "@/data/siteSettings";

export const metadata: Metadata = {
  title: "Contact",
  description: `Écrire aux ${siteSettings.brand} à ${siteSettings.city}, sur WhatsApp ou Instagram.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        subtitle={`Les commandes et les questions passent par WhatsApp. L’atelier est à ${siteSettings.city}, l’adresse de retrait est envoyée après confirmation.`}
        image="/images/tiramisu.jpg"
        alt="Verrines de crème et de fraises"
      />
      <DeliverySection />
      <ContactBand />
    </>
  );
}
