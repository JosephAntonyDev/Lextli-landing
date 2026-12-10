import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { ArrowRight, Check, Flower2, Sprout } from "lucide-react";

import { useTranslation } from "../i18n";
import { m } from "../content";
import { TilesArt, WheelArt } from "../art";
import { GooglePlayButton, LotiImage, useMotion } from "../ui";

const missing = [
  m("Vidas que se acaban"),
  m("Energía que hay que recargar"),
  m("Muros de pago para seguir"),
  m("Anuncios a mitad de la lección"),
  m("Regaños por volver tarde"),
];

function HeroArt() {
  const { t } = useTranslation();
  const motion = useMotion();
  const art = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const tilt = useRef(0);
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );
  return (
    <div
      className="hero-art"
      ref={art}
      onPointerMove={(e) => {
        if (!motion || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        tilt.current = ((e.clientX - box.left) / box.width - 0.5) * 3;
        if (frame.current !== null) return;
        frame.current = requestAnimationFrame(() => {
          art.current?.style.setProperty("--tilt", `${tilt.current}deg`);
          frame.current = null;
        });
      }}
      onPointerLeave={() => {
        if (frame.current !== null) cancelAnimationFrame(frame.current);
        frame.current = null;
        art.current?.style.setProperty("--tilt", "0deg");
      }}
    >
      <div className="card-fan">
        <div className="fan-card fan-card--left" aria-hidden="true">
          <span className="fan-card__number">5</span>
          <WheelArt />
          <span className="fan-card__name">{t("LA RUEDA")}</span>
        </div>
        <div className="fan-card fan-card--right" aria-hidden="true">
          <span className="fan-card__number">6</span>
          <TilesArt />
          <span className="fan-card__name">{t("EL CRÍPTICO")}</span>
        </div>
        <div className="loteria-card">
          <div className="card-heading">
            <span>01</span>
            <span>{t("UN PEQUEÑO COMIENZO")}</span>
            <Flower2 size={20} aria-hidden="true" />
          </div>
          <div className="card-scene">
            <div className="sun-disc" />
            <svg
              className="hello-note"
              viewBox="0 0 320 320"
              aria-hidden="true"
            >
              <text x="160" y="28" textAnchor="middle">
                {t("¡Hola, soy Loti!")}
              </text>
              <path d="M121 36 C93 33 91 52 115 60 M107 53 L115 60 L105 62" />
            </svg>
            <LotiImage
              className="hero-loti"
              name="accessory-book"
              alt={t("Loti, la ajolota rosa de Lextli, lee su pequeño libro")}
              width="380"
              height="380"
              fetchPriority="high"
            />
            <svg
              className="scene-plants"
              viewBox="0 0 400 160"
              aria-hidden="true"
            >
              <g fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M40 150Q60 80 27 22M43 119Q10 110 9 80Q43 84 43 119M46 82Q73 57 73 36Q42 48 46 82M359 150Q340 85 370 35M352 113Q384 97 390 74Q355 81 352 113M351 86Q324 72 326 48Q348 50 351 86" />
              </g>
            </svg>
          </div>
          <div className="card-title">
            <span>{t("EL COMIENZO")}</span>
            <p>{t("Lo pequeño también crece.")}</p>
          </div>
        </div>
      </div>
      <div className="hero-details">
        <div className="floating-word">
          <span className="word-icon" aria-hidden="true">
            <Sprout size={22} />
          </span>
          <div>
            <strong lang="en">
              grow <span>/ɡroʊ/</span>
            </strong>
            <span>{t("crecer · como tú")}</span>
          </div>
          <span className="word-check" aria-hidden="true">
            <Check size={15} />
          </span>
        </div>
        <div className="round-stamp">
          <span>{t("HECHO EN")}</span>
          <span>{t("MÉXICO")}</span>
        </div>
      </div>
    </div>
  );
}

export function Hero({
  heroRef,
  onBeta,
}: {
  heroRef: RefObject<HTMLElement | null>;
  onBeta: () => void;
}) {
  const { t } = useTranslation();
  const stats = [
    [t("3,120"), t("palabras con ejemplos")],
    ["900", t("preguntas de trivia")],
    [t("6,250"), t("audios que suenan sin red")],
    [t("$0"), t("por aprender")],
  ];
  return (
    <>
      <section ref={heroRef} className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="hero-caller">{t("Se va y se corre con…")}</p>
            <h1 id="hero-title">
              <span>{t("Inglés gratis.")}</span>{" "}
              <span className="hero-title__accent">{t("De verdad.")}</span>
            </h1>
            <p className="hero-lead">
              {t(
                "Aprende palabras que se quedan, juega en inglés y practica también sin conexión. Sin vidas, sin energía, sin muros de pago y sin anuncios para seguir.",
              )}
            </p>
            <div className="hero-buttons">
              <a href="#prueba" className="button primary">
                {t("Prueba tu primera palabra")}{" "}
                <ArrowRight size={19} aria-hidden="true" />
              </a>
              <GooglePlayButton onClick={onBeta} />
            </div>
            <ul className="hero-stats" aria-label={t("Lextli en números")}>
              {stats.map(([value, label]) => (
                <li key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>
      <section className="no-band" aria-labelledby="no-title">
        <div className="wrap no-inner">
          <h2 id="no-title">{t("Lo que no vas a encontrar en Lextli")}</h2>
          <ul className="no-list">
            {missing.map((item) => (
              <li key={item}>
                <s>{t(item)}</s>
              </li>
            ))}
          </ul>
          <p>
            {t("Lo que sí: tu ritmo, tus palabras y una ajolota paciente.")}
          </p>
        </div>
      </section>
    </>
  );
}
