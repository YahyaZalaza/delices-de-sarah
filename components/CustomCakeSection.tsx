import Image from "next/image";
import Link from "next/link";
import { siteSettings } from "@/data/siteSettings";
import { CustomCakeDesktop } from "@/components/CustomCakeDesktop";
import { CustomCakeMobile } from "@/components/CustomCakeMobile";
import { Reveal } from "@/components/Reveal";

export function CustomCakeSection() {
  const { custom } = siteSettings;

  return (
    <section
      id="personnalises"
      className="overflow-hidden py-14 sm:py-20 max-md:py-0 min-[1100px]:bg-transparent min-[1100px]:py-0"
    >
      <CustomCakeMobile />
      <div className="shell grid items-center gap-8 max-md:hidden min-[1100px]:hidden">
        <Reveal>
          <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">
            {custom.title}
          </h2>
          <p className="mt-5 font-display text-2xl leading-snug text-berry-deep">{custom.lead}</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {custom.text}
          </p>
          <Link href="/commander?produit=gateau-personnalise" className="btn-berry mt-7">
            {custom.cta}
          </Link>
        </Reveal>

        <div className="relative">
          <p className="pointer-events-none absolute -top-1 right-1 z-10 text-right font-script text-3xl leading-none text-berry sm:text-5xl lg:-right-2">
            Vos rêves
            <span className="block">en gâteaux</span>
          </p>
          <div className="photo-frame relative aspect-[4/5] sm:aspect-[5/4]">
            <Image
              src="/images/custom-cake.jpg"
              alt="Gâteau de cérémonie blanc et rose, décoré de roses et de pivoines"
              fill
              sizes="(max-width: 1024px) 92vw, 560px"
              className="object-cover object-[center_30%]"
            />
            <span className="photo-glow" />
          </div>
        </div>
      </div>
      <CustomCakeDesktop />
    </section>
  );
}
