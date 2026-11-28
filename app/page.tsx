import { Hero } from "@/components/Hero";
import { ProductCarousel } from "@/components/ProductCarousel";
import { CustomCakeSection } from "@/components/CustomCakeSection";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { OrderSteps } from "@/components/OrderSteps";
import { DeliverySection } from "@/components/DeliverySection";
import { InstagramSection } from "@/components/InstagramSection";
import { ContactBand } from "@/components/ContactBand";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteSettings.brand,
  description: siteSettings.description,
  servesCuisine: "Pâtisserie",
  address: {
    "@type": "PostalAddress",
    addressLocality: siteSettings.city,
    addressCountry: "SA",
  },
  areaServed: siteSettings.city,
  sameAs: [socialLinks.instagramUrl],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="home-flow">
      <Hero />
      <ProductCarousel />
      <CustomCakeSection />
      <GalleryCarousel />
      <OrderSteps />
      <DeliverySection />
      <InstagramSection />
      <ContactBand finale />
      </div>
    </>
  );
}
