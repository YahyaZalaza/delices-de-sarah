import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryCarousel } from "@/components/GalleryCarousel";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Un aperçu des gâteaux, cupcakes, cookies et tartelettes des Délices de Sarah.",
};

export default function GaleriePage() {
  return (
    <>
      <PageHero
        title="Galerie"
        subtitle="Un aperçu des créations. Touchez une photo pour l’ouvrir en grand."
        image="/images/macarons.jpg"
        alt="Macarons pastel"
      />
      <GalleryCarousel layout="grid" showHeader={false} />
    </>
  );
}
