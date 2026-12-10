import { useId, useState } from "react";
import { Eye, Lightbulb } from "lucide-react";

import { cast, stones } from "../content";
import { useTranslation } from "../i18n";
import { CardTag } from "../ui";

type CrypticState = "idle" | "wrong" | "hint" | "solved" | "revealed";

/** One real cryptic clue, solvable on the page. */
function MiniCryptic() {
  const { t } = useTranslation();
  const id = useId();
  const [value, setValue] = useState("");
  const [state, setState] = useState<CrypticState>("idle");
  const finished = state === "solved" || state === "revealed";
  const feedback = {
    idle: t("Escribe una palabra de tres letras."),
    wrong: t("Todavía no. Busca entre las letras de «music attic»."),
    hint: t(
      "«Pet» es la definición. «hiding in» avisa que la respuesta se esconde dentro de «music attic».",
    ),
    solved: t("¡Eso es! Una mascota escondida en las letras de la pista."),
    revealed: t("Era CAT: una mascota escondida en las letras de la pista."),
  }[state];
  return (
    <form
      className="mini-cryptic"
      onSubmit={(e) => {
        e.preventDefault();
        if (finished) return;
        setState(value.trim().toUpperCase() === "CAT" ? "solved" : "wrong");
      }}
    >
      <span className="mini-cryptic__label">{t("Pruébalo aquí")}</span>
      <p className="mini-cryptic__clue" lang="en">
        {finished ? (
          <>
            Pet hiding in the musi<mark>c at</mark>tic (3)
          </>
        ) : (
          "Pet hiding in the music attic (3)"
        )}
      </p>
      <div className="mini-cryptic__row">
        <label className="visually-hidden" htmlFor={id}>
          {t("Tu respuesta, tres letras")}
        </label>
        <input
          id={id}
          value={finished ? "CAT" : value}
          onChange={(e) => {
            setValue(e.target.value.replace(/[^a-z]/gi, "").slice(0, 3));
            if (state === "wrong") setState("idle");
          }}
          maxLength={3}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          lang="en"
          readOnly={finished}
          aria-describedby={`${id}-feedback`}
        />
        <button
          type="submit"
          className="button primary small"
          disabled={finished}
        >
          {t("Comprobar")}
        </button>
      </div>
      <div className="mini-cryptic__help">
        <button
          type="button"
          className="text-button"
          disabled={finished || state === "hint"}
          onClick={() => setState("hint")}
        >
          <Lightbulb size={16} aria-hidden="true" /> {t("Una pista")}
        </button>
        <button
          type="button"
          className="text-button"
          disabled={finished}
          onClick={() => setState("revealed")}
        >
          <Eye size={16} aria-hidden="true" /> {t("Ver la solución")}
        </button>
      </div>
      <p
        className={`mini-cryptic__feedback is-${state}`}
        id={`${id}-feedback`}
        role="status"
      >
        {feedback}
      </p>
    </form>
  );
}

export function Games() {
  const { t } = useTranslation();
  return (
    <section
      id="juegos"
      className="games-section"
      aria-labelledby="juegos-title"
    >
      <div className="wrap">
        <div className="section-head section-head--light">
          <CardTag>{t("LOS JUEGOS")}</CardTag>
          <h2 id="juegos-title">{t("Jugar también es estudiar.")}</h2>
          <p>
            {t(
              "Cuatro modos para usar tu inglés sin que se sienta tarea. Ninguno se paga y ninguno te quita vidas.",
            )}
          </p>
        </div>
        <div className="games-grid">
          <article className="game-card game-card--wheel">
            <div className="game-card__copy">
              <span className="game-kicker">{t("Trivia")}</span>
              <h3>{t("La Rueda de Loti")}</h3>
              <p>
                {t(
                  "900 preguntas en 9 categorías, de ciencia a anime, cada una con su anfitrión. Juega contra Loti sin conexión, por turnos con amigos o en vivo.",
                )}
              </p>
              <ul
                className="host-row"
                aria-label={t("Quiénes conducen la trivia")}
              >
                {cast.map((member) => (
                  <li key={member.id}>
                    <img
                      src={`/cast/${member.id}.webp`}
                      alt={member.name}
                      width="44"
                      height="44"
                      loading="lazy"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <img
              className="game-shot"
              src="/app/wheel-light.webp"
              alt={t("Captura de La Rueda de Loti en la app")}
              width="640"
              height="1385"
              loading="lazy"
              decoding="async"
            />
          </article>
          <article className="game-card game-card--cryptic">
            <div className="game-card__copy">
              <span className="game-kicker">{t("Uno al día")}</span>
              <h3>{t("Crípticos de Loti")}</h3>
              <p>
                {t(
                  "Un críptico al día, el mismo para todos: palabras escondidas, anagramas y dobles definiciones. Hay rankings del día, la semana y el mes, y 30 días pasados para jugar sin conexión.",
                )}
              </p>
            </div>
            <MiniCryptic />
          </article>
          <article className="game-card game-card--enigma">
            <div className="game-card__copy">
              <span className="game-kicker">{t("Lógica")}</span>
              <h3>{t("Enigmas de Loti")}</h3>
              <p>
                {t(
                  "Casos cortos para pensar en inglés, sin reloj. Si te atoras, hay una pista de inglés y otra de lógica. El primer paquete, «Primeras pistas», trae 15 casos y pesa 5.6 KB.",
                )}
              </p>
            </div>
            <img
              className="game-shot"
              src="/app/enigma-value-light.webp"
              alt={t("Captura de un caso de Enigmas de Loti")}
              width="640"
              height="1385"
              loading="lazy"
              decoding="async"
            />
          </article>
          <article className="game-card game-card--league">
            <div className="game-card__copy">
              <span className="game-kicker">{t("Competitivo")}</span>
              <h3>{t("Clasificatoria")}</h3>
              <p>
                {t(
                  "Cuando terminas tu práctica del día, se abre la sala. Sube de obsidiana a ópalo y, si llegas al top 100, a la Corona.",
                )}
              </p>
              <ol
                className="stone-row"
                aria-label={t(
                  "Piedras de la Clasificatoria, de la primera a la última",
                )}
              >
                {stones.map((stone) => (
                  <li key={stone.id}>
                    <img
                      src={`/league/stone-${stone.id}.webp`}
                      alt=""
                      width="56"
                      height="56"
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{t(stone.name)}</span>
                  </li>
                ))}
              </ol>
              <p className="league-note">
                <img
                  src="/league/coin-cacao.webp"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                />
                <img
                  src="/league/coin-jade.webp"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                />
                <span>
                  {t(
                    "El cacao y el jade se ganan jugando. No se venden: aquí nadie compra su lugar.",
                  )}
                </span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
