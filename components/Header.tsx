"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteSettings } from "@/data/siteSettings";
import { Logo, WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

const whatsapp = whatsappHref(quickOrderMessage());

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [seenPath, setSeenPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled
          ? "border-white/50 bg-cream/80 shadow-[0_10px_30px_rgba(120,60,75,0.08)] backdrop-blur-md"
          : "border-transparent bg-cream/88 backdrop-blur-sm max-md:bg-[rgba(255,247,244,0.42)] max-md:backdrop-blur-[8px] lg:border-white/30 lg:bg-white/35"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4 max-md:gap-2 max-md:px-3 sm:px-6 lg:grid lg:h-[6.25rem] lg:max-w-[1500px] lg:grid-cols-[auto_1fr_auto] lg:px-8 xl:px-12">
        <Link
          href="/#accueil"
          className="header-brand relative flex h-[4.5rem] w-[calc(100vw-8rem)] max-w-[16.4rem] shrink-0 items-center justify-center overflow-hidden md:hidden"
          aria-label="Les Délices de Sarah, accueil"
        >
          <Image
            src="/images/logo-delices-de-sarah.png"
            alt=""
            width={1024}
            height={341}
            preload
            sizes="262px"
            className="h-auto w-full object-contain"
          />
        </Link>
        <Link href="/#accueil" className="header-brand hidden min-w-0 shrink-0 rounded-full md:flex lg:hidden" aria-label="Les Délices de Sarah, accueil">
          <Logo />
        </Link>
        <Link href="/#accueil" className="header-brand hidden shrink-0 items-center lg:flex" aria-label="Les Délices de Sarah, accueil">
          <Image
            src="/images/logo-delices-de-sarah.png"
            alt=""
            width={1024}
            height={341}
            preload
            style={{ width: "clamp(230px, 18.75vw, 270px)", height: "auto", objectFit: "contain" }}
          />
        </Link>

        <nav className="hidden items-center justify-center gap-1.5 lg:flex xl:gap-2.5" aria-label="Navigation principale">
          {siteSettings.navigation.map((item) => {
            const active =
              item.href === "/commander"
                ? pathname.startsWith("/commander")
                : item.href === "/#accueil" && pathname === "/";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "nav-pill nav-pill-active" : "nav-pill"}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-berry hidden min-h-11 px-3.5 py-0 text-[0.84rem] lg:inline-flex xl:px-4 xl:text-sm"
          >
            <WhatsAppGlyph className="h-4 w-4" />
            Commander sur WhatsApp
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-header-mobile relative inline-flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
            aria-label="Écrire sur WhatsApp"
          >
            <WhatsAppGlyph className="h-5 w-5" />
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_18px_rgba(37,211,102,0.28)] md:inline-flex lg:hidden"
            aria-label="Écrire sur WhatsApp"
          >
            <WhatsAppGlyph className="h-5 w-5" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
          </button>
        </div>
      </div>
    </header>

      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[45] overflow-y-auto bg-cream px-6 pb-28 pt-6"
      >
        <nav className="flex flex-col" aria-label="Menu mobile">
          {siteSettings.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-blush py-4 font-display text-3xl text-ink"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-berry mt-8 w-full">
          <WhatsAppGlyph className="h-5 w-5" />
          Commander sur WhatsApp
        </a>
      </div>
    </>
  );
}
