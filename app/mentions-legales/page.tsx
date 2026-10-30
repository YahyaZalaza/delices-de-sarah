import type { Metadata } from "next";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Informations légales de ${siteSettings.brand}.`,
};

export default function LegalPage() {
  return (
    <article className="shell py-12 sm:py-16">
      <h1 className="font-display text-4xl text-ink sm:text-5xl">Mentions légales</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink-soft">
        <p>
          {siteSettings.brand} est une activité de pâtisserie maison basée à {siteSettings.city},{" "}
          {siteSettings.country}. Ce site est une vitrine : il ne prend pas de paiement en ligne.
        </p>
        <p>
          L’adresse privée de retrait n’est pas publiée. Elle est communiquée uniquement après confirmation
          de la commande.
        </p>
        <p>
          Contact : {socialLinks.instagramHandle}
          {siteSettings.email ? ` · ${siteSettings.email}` : ""}. Les messages de commande sont envoyés via
          WhatsApp.
        </p>
        <p>
          Les photos présentent l’univers des créations. Les prix affichés sont des points de départ et
          peuvent être confirmés selon la taille, le parfum et la décoration.
        </p>
        <p>
          Les informations d’identification complètes de l’activité (nom légal, numéro d’enregistrement)
          seront ajoutées ici par la propriétaire avant la mise en ligne publique.
        </p>
      </div>
    </article>
  );
}
