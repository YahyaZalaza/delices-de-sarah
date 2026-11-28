import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph, WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";
import { TitleArrive } from "@/components/TitleArrive";

/** Textes de la version ordinateur. Le mobile garde siteSettings.contactBand. */
const finale = {
  line1: "Une envie sucrée ?",
  line2: "On en parle !",
  thanks: "Merci pour votre confiance",
  instagram: {
    title: "Suivez nos douceurs",
    text: "Découvrez nos dernières créations et les coulisses de la pâtisserie.",
    cta: "Voir notre Instagram",
  },
  whatsapp: {
    title: "Une commande ? Une question ?",
    text: "Écrivez-nous directement, nous vous répondons rapidement.",
    cta: "Commander sur WhatsApp",
  },
};

export function ContactCloseDesktop() {
  return (
    <div className="close-scene relative hidden overflow-hidden min-[1100px]:block">
      <Image
        src="/images/contact-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_42%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,248,246,0.55)_0%,rgba(255,246,244,0.18)_48%,transparent_72%)]" />

      <div className="relative mx-auto w-full max-w-[1180px] px-8 pb-6 pt-14 xl:pt-16">
        <div className="text-center">
          <Heart className="mx-auto mb-2 h-4 w-4 fill-[#E34F70] text-[#E34F70]" aria-hidden="true" />
          <h2 className="font-display text-[clamp(3.6rem,4.7vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.03em]">
            <TitleArrive from="left" className="block">
              <span className="crea-choc block">{finale.line1}</span>
            </TitleArrive>
            <span className="mt-1 inline-flex items-center justify-center gap-[0.18em]">
              <TitleArrive from="right" delay={160}>
                <span className="crea-berry">{finale.line2}</span>
              </TitleArrive>
              <Heart
                className="close-heart h-[0.36em] w-[0.36em] fill-[#E34F70] text-[#E34F70]"
                aria-hidden="true"
              />
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-8 grid max-w-[800px] grid-cols-2 items-stretch gap-5">
          <div className="close-rise h-full">
            <article className="close-card">
              <div className="flex items-start gap-4">
                <span className="relative shrink-0">
                  <span className="close-ig">
                    <InstagramGlyph className="h-7 w-7 text-white" />
                  </span>
                  <Heart
                    className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-[#E34F70] text-[#E34F70]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="font-display text-[1.7rem] font-semibold leading-tight text-[#5C3330]">
                    {finale.instagram.title}
                  </h3>
                  <p className="mt-1.5 text-[1.02rem] font-medium leading-relaxed text-[#8A6358]">
                    {finale.instagram.text}
                  </p>
                </div>
              </div>
              <a
                href={socialLinks.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="close-cta"
              >
                <InstagramGlyph className="h-4 w-4" />
                {finale.instagram.cta}
                <ArrowRight className="close-arrow h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </div>

          <div className="close-rise h-full">
            <article className="close-card">
              <div className="flex items-start gap-4">
                <span className="relative shrink-0">
                  <span className="close-wa">
                    <WhatsAppGlyph className="h-7 w-7 text-white" />
                  </span>
                  <Heart
                    className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-[#E34F70] text-[#E34F70]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <h3 className="font-display text-[1.7rem] font-semibold leading-tight text-[#5C3330]">
                    {finale.whatsapp.title}
                  </h3>
                  <p className="mt-1.5 text-[1.02rem] font-medium leading-relaxed text-[#8A6358]">
                    {finale.whatsapp.text}
                  </p>
                </div>
              </div>
              <a
                href={whatsappHref(quickOrderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="close-cta"
              >
                {finale.whatsapp.cta}
                <ArrowRight className="close-arrow h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>

        <p className="close-thanks">
          <span className="script-gold relative inline-flex items-center gap-2 whitespace-nowrap">
            {finale.thanks}
            <Heart className="h-[0.72em] w-[0.72em] fill-[#B8862F] text-[#B8862F]" aria-hidden="true" />
            <span className="absolute -bottom-1 left-2 h-px w-[72%] bg-[#C3923E]" aria-hidden="true" />
          </span>
        </p>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1100px] items-center gap-4 px-10" aria-hidden="true">
        <span className="h-px flex-1 bg-[#f0d0d4]" />
        <Heart className="h-3 w-3 fill-[#E7A0AD] text-[#E7A0AD]" />
        <span className="h-px flex-1 bg-[#f0d0d4]" />
      </div>

      <footer className="close-foot relative">
        <div className="close-foot-row mx-auto flex w-full max-w-[1180px] flex-col items-center gap-4 px-8 pr-36">
          <div className="flex w-full items-center justify-between gap-8">
          <Link href="/#accueil" aria-label="Retour à l’accueil" className="close-brand shrink-0">
            <Image
              src="/images/logo-delices-de-sarah.png"
              alt=""
              width={1024}
              height={341}
              style={{ width: "360px", height: "auto", objectFit: "contain" }}
            />
          </Link>
          <div className="flex shrink-0 items-center gap-3.5 text-[1.08rem] text-[#6B4038]">
            <a
              href={socialLinks.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="close-social inline-flex h-12 w-12 items-center justify-center rounded-full"
            >
              <InstagramGlyph className="h-7 w-7" />
            </a>
            <a
              href={whatsappHref(quickOrderMessage())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="close-social inline-flex h-12 w-12 items-center justify-center rounded-full text-[#1f9d55]"
            >
              <WhatsAppGlyph className="h-7 w-7" />
            </a>
            <span className="mx-1 h-5 w-px bg-[#e4c7a4]" aria-hidden="true" />
            <Link href="/mentions-legales" className="hover:text-[#A87532]">
              Mentions légales
            </Link>
            <Link href="/contact" className="hover:text-[#A87532]">
              Contact
            </Link>
          </div>
          </div>
          <p className="close-quote text-center font-display text-[clamp(1.75rem,2.05vw,2.2rem)] italic leading-none">
            <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
              “{siteSettings.quote}”
              <Heart className="h-4 w-4 fill-[#B8862F] text-[#B8862F]" aria-hidden="true" />
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
