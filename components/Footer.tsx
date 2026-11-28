"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph, Logo, WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

export function Footer() {
  const home = usePathname() === "/";

  return (
    <footer className={`border-t border-blush bg-foam${home ? " min-[1100px]:hidden" : ""}`}>
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/#accueil" aria-label="Retour à l’accueil">
          <Logo />
        </Link>
        <p className="max-w-sm font-display text-xl italic leading-snug text-ink-soft">
          “{siteSettings.quote}”
        </p>
        <div className="flex items-center gap-3">
          <a
            href={socialLinks.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink"
            aria-label="Instagram"
          >
            <InstagramGlyph />
          </a>
          <a
            href={whatsappHref(quickOrderMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1f9d55]"
            aria-label="WhatsApp"
          >
            <WhatsAppGlyph />
          </a>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-blush/80 py-4 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>
          {siteSettings.city} · {siteSettings.country}
          {socialLinks.showWhatsappNumber ? ` · ${socialLinks.whatsappDisplay}` : ""}
        </p>
        <p className="flex gap-4">
          <Link href="/mentions-legales" className="hover:text-berry">
            Mentions légales
          </Link>
          <Link href="/contact" className="hover:text-berry">
            Contact
          </Link>
        </p>
      </div>
    </footer>
  );
}
