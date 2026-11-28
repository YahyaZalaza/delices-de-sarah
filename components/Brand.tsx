import { Heart } from "lucide-react";

export function CupcakeMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 7c.8 2.1 2.4 3.1 4.1 3.1 2.5 0 3.7-1.9 3.7-1.9.4 2.5-.6 4.8-2.5 6 2.3.6 4.4 2.5 4.4 5.2 0 1.1-.4 2.1-1 3H15.3c-.6-.9-1-1.9-1-3 0-2.7 2.1-4.6 4.4-5.2-1.9-1.2-2.9-3.5-2.5-6 0 0 1.2 1.9 3.7 1.9 1.7 0 3.3-1 4.1-3.1Z"
        fill="#E7A0AD"
      />
      <ellipse cx="24" cy="23" rx="13.2" ry="2.7" fill="#F4C9D0" />
      <path
        d="M16.2 23.4h15.6l-1.3 11.6c-.2 1.6-1.5 2.8-3.1 2.8h-6.8c-1.6 0-2.9-1.2-3.1-2.8L16.2 23.4Z"
        fill="#F8EBE4"
      />
      <path
        d="M19 24.4c.5 3 .7 6 .3 10.2M24 23.8c.2 3.6 0 7.2-.2 11.2M29 24.4c-.4 3.2-.4 6.4-.2 10.2"
        stroke="#E7CFC6"
        strokeWidth="0.7"
        fill="none"
      />
      <circle cx="32.2" cy="11.2" r="2" fill="#C4536E" />
    </svg>
  );
}

export function Logo({ compact = false, tagHeart = true }: { compact?: boolean; tagHeart?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <CupcakeMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-[1.02rem] font-semibold tracking-tight text-ink sm:text-[1.2rem]">
          Les Délices de Sarah
        </span>
        {!compact && (
          <span className="mt-1 flex items-center gap-1 text-[0.58rem] uppercase tracking-[0.16em] text-berry sm:text-[0.64rem]">
            Pâtisseries maison
            {tagHeart ? <Heart className="h-2.5 w-2.5 fill-berry text-berry" aria-hidden="true" /> : null}
          </span>
        )}
      </span>
    </span>
  );
}

export function WhatsAppGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.76 14.18c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.15-1.53-1.15-2.92 0-1.39.73-2.07 1-2.35.24-.26.64-.38.85-.38h.61c.2 0 .46-.07.72.55.27.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.22-.15.35-.3.54-.14.18-.3.41-.43.55-.14.14-.29.3-.12.58.16.28.73 1.2 1.57 1.95 1.08.96 1.99 1.26 2.27 1.4.28.14.44.12.6-.07.17-.2.7-.81.89-1.09.18-.28.37-.23.62-.14.26.08 1.62.76 1.9.9.28.14.46.21.53.32.07.12.07.68-.17 1.36Z"
      />
    </svg>
  );
}

export function InstagramGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 1.8A3.7 3.7 0 0 0 3.8 7.5v9a3.7 3.7 0 0 0 3.7 3.7h9a3.7 3.7 0 0 0 3.7-3.7v-9a3.7 3.7 0 0 0-3.7-3.7h-9Zm9.85 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z"
      />
    </svg>
  );
}
