import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function PageHero({
  title,
  subtitle,
  image,
  alt,
}: {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="hero-scene">
      <div className="shell grid items-center gap-6 py-8 sm:py-12 lg:grid-cols-2">
        <Reveal>
          <h1 className="glow-title title-line font-display text-4xl text-ink sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{subtitle}</p>
        </Reveal>
        <div className="photo-frame relative aspect-[5/4]">
          <Image src={image} alt={alt} fill priority sizes="(max-width: 1024px) 92vw, 520px" className="object-cover" />
          <span className="photo-glow" />
        </div>
      </div>
    </section>
  );
}
