import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ImgHTMLAttributes, ReactNode } from "react";
import { Pause, Volume2 } from "lucide-react";

import { useTranslation } from "./i18n";
import thinkingSvg from "./assets/loti/expression-thinking.svg?raw";
import thinkingStillSvg from "./assets/loti/expression-thinking-still.svg?raw";

const thinkingImages = {
  animated: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(thinkingSvg)}`,
  still: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(thinkingStillSvg)}`,
};

export const MotionContext = createContext(true);
export const useMotion = () => useContext(MotionContext);

/** Animated SVGs have a "-still" twin for reduced motion and the pause toggle. */
export function LotiImage({
  name,
  ...props
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { name: string }) {
  const motion = useMotion();
  // Bundle the FAQ illustration so a late scroll needs no new image request.
  const src =
    name === "expression-thinking"
      ? thinkingImages[motion ? "animated" : "still"]
      : `/loti/${name}${motion ? "" : "-still"}.svg`;
  return <img {...props} src={src} />;
}

export function GooglePlayButton({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      className="google-play-button"
      onClick={onClick}
      aria-label={`Google Play · ${t("Estado de la beta de Lextli")}`}
    >
      <svg
        width="26"
        height="30"
        viewBox="0 0 30 34"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M2 2 17 17 2 32Z M4 1 22 11 18.5 15.5Z M20 17 24 13 29 16Q30 17 29 18L24 21Z M18.5 18.5 22 23 4 33Z" />
      </svg>
      <span>
        <small>{t("Próximamente en")}</small>
        <strong>Google Play</strong>
      </span>
    </button>
  );
}

/** A section label drawn like the name strip of a lotería card. */
export function CardTag({ children }: { children: ReactNode }) {
  return <span className="card-tag">{children}</span>;
}

/** One shared player, so a new voice always stops the previous one. */
export function useVoice() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const current = useRef<string | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => () => audio.current?.pause(), []);
  const stop = () => {
    current.current = null;
    setPlaying(null);
  };
  function toggle(id: string) {
    if (!audio.current) {
      audio.current = new Audio();
      audio.current.addEventListener("ended", stop);
    }
    const player = audio.current;
    player.pause();
    if (current.current === id) {
      stop();
      return;
    }
    player.src = `/voices/${id}.mp3`;
    current.current = id;
    setPlaying(id);
    // A newer voice interrupts this promise; only the current one may reset.
    Promise.resolve(player.play()).catch(() => {
      if (current.current === id) stop();
    });
  }
  return { playing, toggle };
}

export function VoiceButton({
  id,
  name,
  playing,
  onToggle,
}: {
  id: string;
  name: string;
  playing: boolean;
  onToggle: (id: string) => void;
}) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      className="voice-button"
      aria-pressed={playing}
      aria-label={`${t("Escuchar a")} ${name}`}
      onClick={() => onToggle(id)}
    >
      {playing ? (
        <Pause size={18} aria-hidden="true" />
      ) : (
        <Volume2 size={18} aria-hidden="true" />
      )}
      <span aria-hidden="true">{playing ? t("Pausar") : t("Escuchar")}</span>
    </button>
  );
}
