"use client";

import { useEffect, useRef } from "react";

export function TitleArrive({
  from,
  className = "",
  delay = 0,
  children,
}: {
  from: "left" | "right";
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.classList.add("is-in");
        observer.disconnect();
      },
      { threshold: 0.25, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`title-arrive title-arrive-${from} ${className || "inline-block"}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </span>
  );
}
