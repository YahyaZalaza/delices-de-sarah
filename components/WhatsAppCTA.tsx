import { WhatsAppGlyph } from "@/components/Brand";
import { quickOrderMessage, whatsappHref } from "@/lib/whatsapp";

const href = whatsappHref(quickOrderMessage());

export function WhatsAppCTA() {
  return (
    <>
      <div className="wa-bar fixed inset-x-0 bottom-0 z-40 border-t border-white/70 bg-cream/88 px-4 pt-3 backdrop-blur-md md:hidden">
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-berry w-full">
          <WhatsAppGlyph className="h-5 w-5" />
          Commander sur WhatsApp
        </a>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,180,90,0.35)] md:inline-flex"
        aria-label="Commander sur WhatsApp"
      >
        <WhatsAppGlyph className="h-7 w-7" />
      </a>
    </>
  );
}
