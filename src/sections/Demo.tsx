import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  RotateCcw,
  Sprout,
  Volume2,
  WifiOff,
} from "lucide-react";

import { lessons } from "../content";
import { useTranslation } from "../i18n";
import { useSpeech } from "../useSpeech";
import { CardTag, LotiImage } from "../ui";

function Practice() {
  const { t } = useTranslation();
  const audio = useSpeech();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const questionTitle = useRef<HTMLHeadingElement>(null);
  const lesson = lessons[step];
  const correct = selected === lesson.answer;
  const audioStatus =
    audio.status === "loading"
      ? t("Preparando la voz…")
      : audio.status === "playing"
        ? t("Reproduciendo…")
        : audio.status === "unavailable"
          ? t("Este navegador no ofrece lectura de voz. Puedes leer la frase.")
          : audio.status === "error"
            ? t(
                "La voz no respondió. Puedes volver a intentarlo o leer la frase.",
              )
            : "";
  function next() {
    audio.reset();
    if (step === lessons.length - 1) setDone(true);
    else setStep(step + 1);
    setSelected(null);
    requestAnimationFrame(() => questionTitle.current?.focus());
  }
  return (
    <div className="demo-card">
      <div className="demo-top">
        <span>
          <Sprout size={18} aria-hidden="true" /> {t("TU PRIMER BROTE")}
        </span>
        <span>{done ? 3 : step + 1} / 3</span>
      </div>
      <div className="progress-track">
        <i style={{ width: `${done ? 100 : (step / 3) * 100}%` }} />
      </div>
      {done ? (
        <div className="demo-complete">
          <LotiImage
            name="expression-excited"
            alt={t("Loti celebra contigo")}
            width="150"
            height="150"
            loading="lazy"
          />
          <h3 ref={questionTitle} tabIndex={-1}>
            {t("Ya empezó a crecer.")}
          </h3>
          <p>
            {t("Tres palabras, un pequeño comienzo.")}{" "}
            {t("Imagina todo lo que viene después.")}
          </p>
          <button
            className="button primary"
            onClick={() => {
              setDone(false);
              setStep(0);
              requestAnimationFrame(() => questionTitle.current?.focus());
            }}
          >
            <RotateCcw size={18} aria-hidden="true" /> {t("Volver a practicar")}
          </button>
        </div>
      ) : (
        <>
          <div className="word-question">
            <span>{t("¿QUÉ SIGNIFICA…?")}</span>
            <h3 ref={questionTitle} tabIndex={-1}>
              <span lang="en">{lesson.word}</span>
              <button
                className="sound-button"
                aria-label={`${t("Escuchar")}: ${lesson.sentence}`}
                onClick={() => audio.speak(lesson.sentence)}
                aria-busy={audio.status === "loading"}
                disabled={
                  audio.status === "loading" || audio.status === "playing"
                }
              >
                <Volume2 size={22} aria-hidden="true" />
              </button>
            </h3>
            <p lang="en">{lesson.sentence}</p>
          </div>
          <div className="answer-options">
            {lesson.choices.map((choice, i) => (
              <button
                key={`${step}-${i}`}
                aria-label={`${String.fromCharCode(65 + i)} ${t(choice)}`}
                disabled={correct}
                className={`answer ${selected === i ? (correct ? "correct" : "incorrect") : ""}`}
                onClick={() => {
                  setSelected(i);
                  if (i === lesson.answer)
                    requestAnimationFrame(() => nextButton.current?.focus());
                }}
              >
                <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                {t(choice)}
                {selected === i &&
                  (correct ? (
                    <Check size={20} aria-hidden="true" />
                  ) : (
                    <RotateCcw size={18} aria-hidden="true" />
                  ))}
              </button>
            ))}
          </div>
          <div className="answer-feedback" role="status">
            {selected === null
              ? t("Sin reloj. Sin presión. Dale una oportunidad.")
              : correct
                ? `${t("¡Eso es!")} ${t(lesson.translation)}`
                : t(
                    "Casi. Prueba otra opción; aquí equivocarse también cuenta.",
                  )}
            {audioStatus && (
              <small className="audio-status">{audioStatus}</small>
            )}
          </div>
          {correct && (
            <button
              ref={nextButton}
              className="button primary next-button"
              onClick={next}
            >
              {step === 2 ? t("Ver mi pequeño logro") : t("Siguiente palabra")}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          )}
        </>
      )}
      <div className="demo-caption">
        {t("Una muestra de práctica · No guarda progreso en la app")}
      </div>
    </div>
  );
}

export function Demo() {
  const { t } = useTranslation();
  return (
    <section
      id="prueba"
      className="demo-section"
      aria-labelledby="prueba-title"
    >
      <div className="wrap demo-layout">
        <div className="demo-copy">
          <CardTag>{t("LA PRUEBA")}</CardTag>
          <h2 id="prueba-title">
            {t("Tu primera palabra")} {t("está a")} {t("un clic.")}
          </h2>
          <p>
            {t(
              "No necesitas una cuenta ni un gran propósito de año nuevo. Solo un poquito de curiosidad.",
            )}
          </p>
          <div className="demo-note">
            <LotiImage
              name="expression-wink"
              alt=""
              width="88"
              height="88"
              loading="lazy"
            />
            <span>
              {t("«Si te equivocas,")} {t("lo intentamos otra vez.»")}
              <small>{t("— Loti, tu compañera")}</small>
            </span>
          </div>
          <span className="demo-detail">
            <WifiOff size={17} aria-hidden="true" />
            {t("Esta práctica funciona sin enviar tus respuestas.")}
          </span>
        </div>
        <Practice />
      </div>
    </section>
  );
}
