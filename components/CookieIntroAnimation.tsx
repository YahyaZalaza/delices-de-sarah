"use client";

import { useEffect } from "react";

const cookies = [
  { x: "-34vw", y: "-26vh", r: "-22deg", s: "1.05", delay: "0ms", size: 74 },
  { x: "32vw", y: "-20vh", r: "20deg", s: "0.92", delay: "40ms", size: 62 },
  { x: "-18vw", y: "22vh", r: "16deg", s: "1", delay: "20ms", size: 68 },
  { x: "24vw", y: "24vh", r: "-18deg", s: "0.82", delay: "70ms", size: 56 },
  { x: "4vw", y: "-34vh", r: "10deg", s: "0.7", delay: "30ms", size: 46 },
  { x: "-40vw", y: "4vh", r: "-8deg", s: "0.58", delay: "80ms", size: 40 },
  { x: "40vw", y: "2vh", r: "28deg", s: "0.52", delay: "50ms", size: 38 },
];

const crumbs = [
  { x: "-14vw", y: "-12vh", r: "20deg", s: "1", delay: "10ms", size: 8 },
  { x: "12vw", y: "-16vh", r: "-10deg", s: "1", delay: "30ms", size: 6 },
  { x: "-22vw", y: "10vh", r: "40deg", s: "1", delay: "20ms", size: 7 },
  { x: "18vw", y: "12vh", r: "-30deg", s: "1", delay: "50ms", size: 5 },
  { x: "8vw", y: "18vh", r: "12deg", s: "1", delay: "40ms", size: 9 },
  { x: "-8vw", y: "-22vh", r: "-24deg", s: "1", delay: "15ms", size: 6 },
  { x: "28vw", y: "-8vh", r: "18deg", s: "1", delay: "60ms", size: 5 },
  { x: "-30vw", y: "-8vh", r: "-16deg", s: "1", delay: "45ms", size: 7 },
  { x: "6vw", y: "-8vh", r: "8deg", s: "1", delay: "25ms", size: 4 },
  { x: "-4vw", y: "16vh", r: "26deg", s: "1", delay: "55ms", size: 5 },
];

function CookieShape({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="31" fill="#C98445" />
      <circle cx="40" cy="40" r="27" fill="#E0A15C" />
      <circle cx="40" cy="40" r="24" fill="#E8B16A" />
      <circle cx="28" cy="32" r="4.2" fill="#5A3318" />
      <circle cx="48" cy="28" r="3.4" fill="#4A2A14" />
      <circle cx="36" cy="48" r="4.4" fill="#5C3216" />
      <circle cx="54" cy="46" r="3" fill="#3D2412" />
      <circle cx="24" cy="46" r="2.6" fill="#6B3E20" />
      <circle cx="46" cy="38" r="2.2" fill="#6A3C1E" />
    </svg>
  );
}

export function CookieIntroAnimation() {
  useEffect(() => {
    if (document.documentElement.dataset.skipIntro === "1") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeout = window.setTimeout(() => {
      try {
        sessionStorage.setItem("lds-intro", "1");
      } catch {
        /* navigation privée : l’animation reste simplement courte */
      }
      document.documentElement.dataset.skipIntro = "1";
    }, 1320);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className="cookie-intro" aria-hidden="true">
      {cookies.map((piece) => (
        <span
          key={`${piece.x}-${piece.y}`}
          className="cookie-piece"
          style={{
            ["--x" as string]: piece.x,
            ["--y" as string]: piece.y,
            ["--r" as string]: piece.r,
            ["--s" as string]: piece.s,
            ["--delay" as string]: piece.delay,
          }}
        >
          <CookieShape size={piece.size} />
        </span>
      ))}
      {crumbs.map((piece) => (
        <span
          key={`${piece.x}-${piece.y}-${piece.size}`}
          className="cookie-crumb"
          style={{
            width: piece.size,
            height: piece.size,
            borderRadius: "999px",
            background: "#C4844A",
            ["--x" as string]: piece.x,
            ["--y" as string]: piece.y,
            ["--r" as string]: piece.r,
            ["--s" as string]: piece.s,
            ["--delay" as string]: piece.delay,
          }}
        />
      ))}
    </div>
  );
}
