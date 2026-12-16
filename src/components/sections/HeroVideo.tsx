"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  src: string;
}


export function HeroVideo({ src }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const setRef = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.controls = false;
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlaying = () => setPlaying(true);
    const tryPlay = () => {
      void video.play().catch(() => {
        /* autoplay bloqueado: o vídeo continua invisível e o poster aparece */
      });
    };

    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadedmetadata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    // Caso o vídeo já tenha começado antes de o React anexar o listener
    if (!video.paused && video.readyState >= 3) setPlaying(true);
    tryPlay();

    // Se o Safari bloquear, tenta de novo no primeiro toque ou rolagem
    const onInteraction = () => {
      tryPlay();
      window.removeEventListener("touchstart", onInteraction);
      window.removeEventListener("scroll", onInteraction);
    };
    window.addEventListener("touchstart", onInteraction, { passive: true });
    window.addEventListener("scroll", onInteraction, { passive: true });

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadedmetadata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchstart", onInteraction);
      window.removeEventListener("scroll", onInteraction);
    };
  }, []);

  return (
    <video
      ref={setRef}
      className={`hero-video pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 motion-reduce:hidden ${
        playing ? "opacity-100" : "opacity-0"
      }`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden
      tabIndex={-1}
    />
  );
}