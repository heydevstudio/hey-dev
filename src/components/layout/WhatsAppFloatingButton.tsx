"use client";

import { useEffect, useState } from "react";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { messages, whatsappHref } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const intersectingTargets = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) intersectingTargets.add(entry.target);
        else intersectingTargets.delete(entry.target);
      }
      setIsVisible(intersectingTargets.size === 0);
    });

    document
      .querySelectorAll("[data-hide-floating-cta]")
      .forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return (
    <ExternalLink
      href={whatsappHref(messages.quote)}
      inert={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-90 flex items-center justify-center gap-2 bg-accent px-6 py-3.5 pb-[calc(--spacing(3.5)+env(safe-area-inset-bottom))] text-ui font-semibold text-on-accent shadow-floating transition-[opacity,translate,background-color] selection:bg-foreground selection:text-bg hover:bg-accent-hover motion-reduce:transition-[opacity,background-color] md:inset-x-auto md:top-1/2 md:right-[env(safe-area-inset-right)] md:bottom-auto md:-translate-y-1/2 md:rounded-l-md md:px-4.5 md:py-3 md:text-label md:shadow-floating-md md:[writing-mode:vertical-rl] ${
        isVisible
          ? "opacity-100"
          : "pointer-events-none translate-y-full opacity-0 md:translate-x-full"
      }`}
    >
      <span className="md:hidden">Solicitar presupuesto</span>
      <span className="hidden md:inline">Presupuesto</span>
    </ExternalLink>
  );
}
