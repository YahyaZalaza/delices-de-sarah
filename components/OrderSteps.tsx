import Image from "next/image";
import { siteSettings } from "@/data/siteSettings";
import { Reveal } from "@/components/Reveal";
import { OrderStepsDesktop } from "@/components/OrderStepsDesktop";

export function OrderSteps() {
  return (
    <section className="bg-powder py-14 sm:py-20 min-[1100px]:bg-transparent min-[1100px]:py-0">
      <div className="shell min-[1100px]:hidden">
        <Reveal>
          <h2 className="glow-title title-line font-display text-4xl text-ink sm:text-5xl">
            {siteSettings.order.title}
          </h2>
          <p className="mt-4 text-base text-ink-soft sm:text-lg">{siteSettings.order.subtitle}</p>
        </Reveal>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {siteSettings.steps.map((step, index) => (
            <li key={step.title} className="rounded-[1.5rem] bg-foam p-4 shadow-[0_10px_28px_rgba(140,70,85,0.06)]">
              <div className="flex items-center gap-3">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                  <Image src={step.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-berry text-sm font-medium text-white">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] leading-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <OrderStepsDesktop />
    </section>
  );
}
