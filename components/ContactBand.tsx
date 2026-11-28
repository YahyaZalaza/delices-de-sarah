import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph, WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";
import { ContactCloseDesktop } from "@/components/ContactCloseDesktop";

export function ContactBand({ finale = false }: { finale?: boolean }) {
  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-cream py-16 sm:py-20${finale ? " min-[1100px]:bg-transparent min-[1100px]:py-0" : ""}`}
    >
      <div className={finale ? "min-[1100px]:hidden" : undefined}>
      <p className="pointer-events-none absolute left-4 top-6 font-script text-3xl text-berry/80 sm:left-10 sm:text-5xl">
        Une envie sucrée ?
        <span className="block">On en parle !</span>
      </p>
      <p className="pointer-events-none absolute bottom-6 right-4 text-right font-script text-3xl text-berry/80 sm:right-10 sm:text-5xl">
        Merci pour
        <span className="block">votre confiance</span>
      </p>
      <div className="shell grid gap-4 pt-16 sm:grid-cols-2 sm:pt-20">
        <a
          href={socialLinks.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[1.6rem] border border-white bg-foam p-5 shadow-[0_12px_30px_rgba(140,70,85,0.06)] transition hover:-translate-y-1"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f8d3dc] to-[#e7b0c0] text-white">
            <InstagramGlyph className="h-6 w-6" />
          </span>
          <span className="mt-4 block font-display text-2xl text-ink">
            {siteSettings.contactBand.instagramTitle}
          </span>
          <span className="mt-1 block text-sm text-ink-soft">
            {siteSettings.contactBand.instagramText}
          </span>
          <span className="btn-soft mt-5 w-full">Voir mon Instagram</span>
        </a>
        <a
          href={whatsappHref(quickOrderMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[1.6rem] border border-white bg-foam p-5 shadow-[0_12px_30px_rgba(140,70,85,0.06)] transition hover:-translate-y-1"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white">
            <WhatsAppGlyph className="h-6 w-6" />
          </span>
          <span className="mt-4 block font-display text-2xl text-ink">
            {siteSettings.contactBand.whatsappTitle}
          </span>
          <span className="mt-1 block text-sm text-ink-soft">
            {siteSettings.contactBand.whatsappText}
          </span>
          <span className="btn-wa mt-5 w-full">Ouvrir WhatsApp</span>
        </a>
      </div>
      </div>
      {finale ? <ContactCloseDesktop /> : null}
    </section>
  );
}
