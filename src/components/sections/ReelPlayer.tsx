"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

import { LuPlay } from "react-icons/lu";

import videoPoster from "@/assets/images/portada-video.jpg";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { messages, whatsappHref } from "@/lib/whatsapp";

const CTA_REVEAL_TIME = 22.2;

export function ReelPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasReachedCta, setHasReachedCta] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isCtaVisible = hasReachedCta && !isFullscreen;
  const shouldFocusVideo = useRef(false);
  const shouldFocusCta = useRef(false);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  function updateCta(hasReached: boolean) {
    if (hasReached && !hasReachedCta) {
      shouldFocusCta.current = document.activeElement === videoRef.current;
    }
    setHasReachedCta(hasReached);
  }

  function startPlayback(event: MouseEvent<HTMLElement>) {
    shouldFocusVideo.current = document.activeElement === event.currentTarget;
    videoRef.current?.play().catch(() => setHasStarted(false));
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) video.play().catch(() => undefined);
    else video.pause();
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updateFullscreen = () =>
      setIsFullscreen(document.fullscreenElement === video);
    video.addEventListener("fullscreenchange", updateFullscreen);
    return () =>
      video.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    if (hasStarted && shouldFocusVideo.current) {
      videoRef.current?.focus({ preventScroll: true });
    }
  }, [hasStarted]);

  useEffect(() => {
    if (isCtaVisible && shouldFocusCta.current) {
      shouldFocusCta.current = false;
      ctaRef.current?.focus({ preventScroll: true });
    }
  }, [isCtaVisible]);

  return (
    <div className="relative aspect-9/16 w-full max-w-72.5 overflow-hidden rounded-lg border border-line-strong shadow-raised">
      <video
        ref={videoRef}
        playsInline
        controls={hasStarted && !isCtaVisible}
        preload="none"
        poster={videoPoster.src}
        onClick={
          !hasStarted
            ? startPlayback
            : isCtaVisible
              ? togglePlayback
              : undefined
        }
        onPlay={() => setHasStarted(true)}
        onEnded={() => updateCta(true)}
        onTimeUpdate={(event) =>
          updateCta(event.currentTarget.currentTime >= CTA_REVEAL_TIME)
        }
        onSeeking={(event) => {
          if (event.currentTarget.currentTime < CTA_REVEAL_TIME) {
            updateCta(false);
          }
        }}
        className={`block size-full bg-bg-dark object-cover [&:fullscreen]:object-contain ${hasStarted && !isCtaVisible ? "" : "cursor-pointer"}`}
      >
        <source src="/video.mp4" type="video/mp4" />
        Tu navegador no soporta video HTML5.
      </video>

      {!hasStarted && (
        <button
          type="button"
          aria-label="Reproducir video"
          onClick={startPlayback}
          className="absolute inset-0 z-2 m-auto flex size-16 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white transition-colors hover:bg-black/60"
        >
          <LuPlay aria-hidden="true" className="ml-0.5 size-6.5 fill-current" />
        </button>
      )}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t/srgb from-black/80 to-transparent transition-opacity ${
          isCtaVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      <ExternalLink
        ref={ctaRef}
        href={whatsappHref(messages.reel)}
        inert={!isCtaVisible}
        className={`absolute inset-x-3.5 bottom-11.5 inline-flex items-center justify-center rounded-sm bg-accent p-3 text-label font-medium whitespace-nowrap text-on-accent transition-[opacity,translate,background-color] selection:bg-foreground selection:text-bg hover:bg-accent-hover motion-reduce:transition-[opacity,background-color] ${
          isCtaVisible
            ? "opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        Consultar por mi proyecto
      </ExternalLink>
    </div>
  );
}
