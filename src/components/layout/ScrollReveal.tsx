"use client";

import { useEffect } from "react";

const STAGGER_MS = 100;
const MAX_STAGGER_STEPS = 4;

export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const order = new Map(elements.map((element, index) => [element, index]));

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0));

        entering.forEach((element, index) => {
          const step = Math.min(index, MAX_STAGGER_STEPS);
          element.style.setProperty("--reveal-delay", `${step * STAGGER_MS}ms`);
          element.setAttribute("data-revealed", "");
          observer.unobserve(element);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
