"use client";

import { useEffect, useState } from "react";
import { WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

const href = whatsappHref(quickOrderMessage());

export function WhatsAppCTA() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector(".hero-mobile");
      if (!hero || getComputedStyle(hero).display === "none") {
        setPastHero(true);
        return;
      }
      const bottom = hero.getBoundingClientRect().bottom;
      setPastHero(bottom < window.innerHeight * 0.42);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div
        className="wa-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/70 bg-cream/88 px-4 pt-3 backdrop-blur-md md:hidden"
        data-hidden={pastHero ? undefined : "1"}
        aria-hidden={pastHero ? undefined : true}
      >
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-berry w-full">
          <WhatsAppGlyph className="h-5 w-5" />
          Commander sur WhatsApp
        </a>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float fixed bottom-6 right-6 z-40 hidden h-16 w-16 items-center justify-center rounded-full text-white md:inline-flex"
        aria-label="Commander sur WhatsApp"
      >
        <WhatsAppGlyph className="h-7 w-7" />
      </a>
    </>
  );
}
