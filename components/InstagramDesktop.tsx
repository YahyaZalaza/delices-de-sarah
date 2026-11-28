import Image from "next/image";
import { ArrowRight, Heart } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { socialLinks } from "@/data/socialLinks";
import { InstagramGlyph } from "@/components/Brand";
import { TitleArrive } from "@/components/TitleArrive";

/** Visuels de la version ordinateur. Le texte principal vient de siteSettings.instagram. */
const shots = [
  {
    src: "/images/instagram-1.jpg",
    alt: "Dessert individuel au chocolat, crème et truffes",
  },
  {
    src: "/images/instagram-2.jpg",
    alt: "Cupcakes vanille à la crème et copeaux de chocolat",
  },
  {
    src: "/images/instagram-3.jpg",
    alt: "Cookies au chocolat, l’un cassé et fondant",
  },
  {
    src: "/images/instagram-4.jpg",
    alt: "Macarons crème, vanille et café",
  },
  {
    src: "/images/instagram-5.jpg",
    alt: "Mini tartelettes chocolat et vanille",
  },
  {
    src: "/images/instagram-6.jpg",
    alt: "Assortiment de petites bouchées chocolat et vanille",
  },
] as const;

export function InstagramDesktop() {
  const { instagram } = siteSettings;
  const [first, ...rest] = instagram.title.split(" ");
  const second = rest.join(" ");

  return (
    <div className="ig-scene relative hidden overflow-hidden min-[1100px]:block">
      <Image
        src="/images/instagram-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_62%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,246,246,0.34)_0%,rgba(255,246,246,0.05)_58%,transparent_78%)]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-8 py-14 xl:py-16">
        <div className="flex items-end justify-between gap-8">
          <div className="min-w-0">
            <p className="ig-in mb-2 flex items-center gap-2.5 text-[#d7b48a]" aria-hidden="true">
              <span className="h-px w-12 bg-[#d7b48a]" />
              <Heart className="h-3 w-3 fill-[#E34F70] text-[#E34F70]" />
              <span className="h-px w-8 bg-[#e7c4bc]" />
            </p>
            <h2 className="flex items-center gap-[0.28em] font-display text-[clamp(3.7rem,4.7vw,5.5rem)] font-bold leading-none tracking-[-0.03em]">
              <TitleArrive from="left">
                <span className="crea-choc">{first}</span>
              </TitleArrive>
              <TitleArrive from="right" delay={160} className="inline-flex items-center gap-[0.28em]">
                <span className="crea-berry">{second}</span>
                <Heart className="h-[0.38em] w-[0.38em] shrink-0 fill-[#E34F70] text-[#E34F70]" aria-hidden="true" />
              </TitleArrive>
            </h2>
            <p className="ig-in mt-3 max-w-[40rem] text-[clamp(1.12rem,1.25vw,1.32rem)] font-semibold leading-snug text-[#6B4038]">
              {instagram.text}
            </p>
          </div>

          <div className="ig-script shrink-0 pb-2 pr-6">
            <div className="-rotate-6 text-right">
              <p className="script-gold font-script text-[clamp(2.15rem,2.5vw,2.9rem)] leading-[1.05]">
                Nos douceurs
                <br />
                au quotidien
              </p>
              <span className="mt-1 ml-auto block h-px w-16 bg-[#C3923E]" aria-hidden="true" />
              <Heart className="ml-auto mt-1 h-3.5 w-3.5 fill-[#B8862F] text-[#B8862F]" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="relative mt-7">
          <div className="grid grid-cols-6 gap-3 pr-[5.4rem]">
            {shots.map((shot, index) => (
              <div
                key={shot.src}
                className="ig-rise"
                style={{ animationDelay: `${0.22 + index * 0.07}s` }}
              >
                <a
                  href={socialLinks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-shot"
                  aria-label={shot.alt}
                >
                  <span className="relative block aspect-square">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="16vw"
                      className="ig-photo object-cover object-center"
                    />
                  </span>
                </a>
              </div>
            ))}
          </div>
          <div className="ig-badge" aria-hidden="true">
            <InstagramGlyph className="h-8 w-8 text-white" />
          </div>
        </div>

        <div className="ig-cta-in mt-6">
          <a href={socialLinks.instagramUrl} target="_blank" rel="noopener noreferrer" className="ig-cta">
            <InstagramGlyph className="h-4 w-4" />
            {instagram.cta}
            <ArrowRight className="ig-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
