import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";

import { board } from "../content";
import type { CardArt } from "../content";
import { Bean, EnigmaArt, PriceArt, TilesArt, WheelArt } from "../art";
import { useTranslation } from "../i18n";
import { CardTag, LotiImage } from "../ui";

// Rows, columns and both diagonals of the 4 × 4 board.
const lines = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15],
  [0, 4, 8, 12],
  [1, 5, 9, 13],
  [2, 6, 10, 14],
  [3, 7, 11, 15],
  [0, 5, 10, 15],
  [3, 6, 9, 12],
];

export function CardArtView({ art }: { art: CardArt }) {
  switch (art.kind) {
    case "sticker":
      return (
        <LotiImage
          className="card-art"
          name={`stickers/${art.file}`}
          alt=""
          width="120"
          height="120"
          loading="lazy"
          decoding="async"
        />
      );
    case "image":
      return (
        <img
          className="card-art card-art--object"
          src={art.src}
          alt=""
          width="120"
          height="120"
          loading="lazy"
          decoding="async"
        />
      );
    case "wheel":
      return <WheelArt />;
    case "tiles":
      return <TilesArt />;
    case "enigma":
      return <EnigmaArt />;
    case "price":
      return <PriceArt />;
  }
}

export function Board() {
  const { t } = useTranslation();
  const [beans, setBeans] = useState<number[]>([]);
  const won = lines.some((line) => line.every((i) => beans.includes(i)));
  const toggle = (index: number) =>
    setBeans((current) =>
      current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index],
    );
  return (
    <section id="tabla" className="board-section" aria-labelledby="tabla-title">
      <div className="wrap">
        <div className="section-head">
          <CardTag>{t("LA TABLA")}</CardTag>
          <h2 id="tabla-title">{t("Todo Lextli cabe en una tabla.")}</h2>
          <p>
            {t(
              "Dieciséis cartas, una por cada cosa que ya trae la app. Toca las que te gusten para ponerles un frijolito; si llenas una línea, ¡lotería!",
            )}
          </p>
        </div>
        <div className="board">
          {board.map((row, r) => (
            <div
              className="board-row"
              role="group"
              aria-labelledby={`board-row-${r}`}
              key={row.row}
            >
              <h3 className="board-row__label" id={`board-row-${r}`}>
                {t(row.row)}
              </h3>
              {row.cards.map((card, c) => {
                const index = r * 4 + c;
                const marked = beans.includes(index);
                return (
                  <button
                    key={card.name}
                    type="button"
                    className="board-card"
                    aria-pressed={marked}
                    aria-labelledby={`board-card-${index}`}
                    aria-describedby={`board-text-${index}`}
                    onClick={() => toggle(index)}
                  >
                    <span className="board-card__number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="board-card__art">
                      <CardArtView art={card.art} />
                      {marked && <Bean turn={((index * 37) % 50) - 25} />}
                    </span>
                    <span
                      className="board-card__name"
                      id={`board-card-${index}`}
                    >
                      {t(card.name)}
                    </span>
                    <span
                      className="board-card__text"
                      id={`board-text-${index}`}
                    >
                      {t(card.text)}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="board-result" role="status">
          {won && (
            <div className="loteria-banner">
              <strong>{t("¡Lotería!")}</strong>
              <p>
                {t("Llenaste una línea. Ahora prueba una palabra de verdad.")}
              </p>
              <div className="loteria-banner__actions">
                <a href="#prueba" className="button primary">
                  {t("Prueba tu primera palabra")}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="button quiet"
                  onClick={() => setBeans([])}
                >
                  <RotateCcw size={16} aria-hidden="true" />{" "}
                  {t("Limpiar la tabla")}
                </button>
              </div>
            </div>
          )}
        </div>
        {!won && beans.length > 0 && (
          <button
            type="button"
            className="text-button board-clear"
            onClick={() => setBeans([])}
          >
            <RotateCcw size={15} aria-hidden="true" /> {t("Limpiar la tabla")}
          </button>
        )}
      </div>
    </section>
  );
}
