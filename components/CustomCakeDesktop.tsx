import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Heart } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { TitleArrive } from "@/components/TitleArrive";

const accents = ["Anniversaires", "mariages", "fêtes religieuses", "gâteau de vos rêves"];

function accentText(text: string) {
  return text.split(new RegExp(`(${accents.join("|")})`, "g")).map((part, index) =>
    accents.includes(part) ? (
      <span key={`${part}-${index}`} className="font-semibold text-[#C93658]">
        {part}
      </span>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    ),
  );
}

export function CustomCakeDesktop() {
  const { custom } = siteSettings;
  const lead = custom.lead.replace(/\.\s*$/, " !");
  const [scriptFirst, ...scriptRest] = custom.script.split(" en ");

  return (
    <div className="gateau-scene relative hidden min-h-[920px] overflow-hidden min-[1100px]:block">
      <Image
        src="/images/custom-cake-desktop.jpg"
        alt="Gâteau personnalisé au chocolat, à la crème et aux fruits rouges"
        fill
        sizes="100vw"
        className="gateau-photo object-cover object-[40%_38%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,246,244,0.72)_0%,rgba(255,242,240,0.38)_32%,rgba(255,242,240,0.08)_48%,transparent_62%)]" />

      <p className="script-gold pointer-events-none absolute right-8 top-5 z-10 max-w-[14.5rem] text-right font-script text-[3.05rem] leading-[0.95]">
        {scriptFirst}
        <span className="script-gold mt-1 block">
          en {scriptRest.join(" en ")}
          <Heart className="ml-2 inline h-5 w-5 -translate-y-1 fill-[#B8862F] text-[#B8862F]" aria-hidden="true" />
        </span>
      </p>

      <div className="relative z-10 mx-auto flex min-h-[920px] w-full max-w-[1440px] items-center px-12 xl:px-16">
        <div className="w-[min(44rem,50%)]">
          <p className="gateau-in-eyebrow flex items-center gap-4 text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#C93658]">
            <span className="h-px w-16 bg-[#e7a3b6]" aria-hidden="true" />
            Un gâteau unique pour tous vos moments
          </p>
          <h2 className="mt-4 font-display text-[clamp(4.35rem,5.5vw,6.35rem)] font-bold leading-[0.88] tracking-[-0.03em]">
            <TitleArrive from="left" className="block">
              <span className="crea-choc flex items-center gap-3 whitespace-nowrap">
                Gâteaux
                <Heart className="h-[0.34em] w-[0.34em] fill-[#E34F70] text-[#E34F70]" aria-hidden="true" />
                <svg viewBox="0 0 78 28" className="h-[0.22em] w-[0.62em] text-[#e7a0b0]" aria-hidden="true">
                  <path
                    d="M2 18c8-14 18-14 26-2s14 14 24 2 16-12 24-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </TitleArrive>
            <TitleArrive from="right" delay={160} className="block">
              <span className="crea-berry relative mt-1 inline-block whitespace-nowrap">
                personnalisés
                <span className="absolute -bottom-[0.06em] left-[4%] h-[0.07em] w-[78%] rounded-full bg-gradient-to-r from-[#e7a0b0] via-[#c93658] to-transparent" />
              </span>
            </TitleArrive>
          </h2>
          <p className="gateau-in-lead mt-6 text-[1.7rem] font-bold leading-snug text-[#3F211E]">{lead}</p>
          <p className="gateau-in-copy mt-4 max-w-[36rem] text-[1.18rem] font-medium leading-[1.55] text-[#56342F]">
            {accentText(custom.text)}
          </p>
          <Link href="/commander?produit=gateau-personnalise" className="btn-berry gateau-cta gateau-in-cta mt-8">
            <FileText className="h-5 w-5" aria-hidden="true" />
            {custom.cta}
            <ArrowRight className="gateau-arrow h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
