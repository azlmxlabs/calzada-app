"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import type { ClipContent } from "../content";

/**
 * The clip of the header.
 *
 * The still image is always there: it is the fallback when the clip cannot be played
 * and the image that the visitor sees before the first interaction. The clip starts
 * only after the first interaction, it is silent, it loops, and it can be paused with a
 * visible control, because the movement of the page may not go on for more than five
 * seconds without the person being able to stop it (FR-010, FR-011 and FR-009).
 *
 * When the operating system asks for reduced motion, the clip never plays.
 */
export function HeaderClip({ clip }: { clip: ClipContent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  const prefersReducedMotion = useCallback(() => {
    return (
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    function start() {
      // The clip starts once, after the first interaction of the person. When the
      // person stops it, no other interaction starts it again (FR-009 and FR-010).
      if (startedRef.current) {
        return;
      }
      startedRef.current = true;

      const video = videoRef.current;
      if (!video) {
        return;
      }
      void video.play().then(
        () => {
          setPlaying(true);
          setHasPlayed(true);
        },
        () => setPlaying(false)
      );
    }

    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    for (const event of events) {
      window.addEventListener(event, start, { once: true, passive: true });
    }

    return () => {
      for (const event of events) {
        window.removeEventListener(event, start);
      }
    };
  }, [prefersReducedMotion]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (playing) {
      video.pause();
      setPlaying(false);
      return;
    }
    void video.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  }

  return (
    <figure className="relative overflow-hidden rounded-lg border border-border bg-surface-muted">
      <video
        ref={videoRef}
        className="aspect-video w-full object-cover"
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={clip.alt}
        data-testid="header-clip"
      >
        <source src={clip.src} type="video/mp4" />
      </video>

      {hasPlayed && (
        <button
          type="button"
          onClick={togglePlayback}
          className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-3 text-body-small text-foreground transition-colors duration-fast ease-standard hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          data-testid="clip-pause"
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-4" />
          ) : (
            <Play aria-hidden="true" className="size-4" />
          )}
          <span>{playing ? clip.pauseLabel : clip.resumeLabel}</span>
        </button>
      )}
    </figure>
  );
}
