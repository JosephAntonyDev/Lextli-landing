import { useState } from "react";
import { Compass } from "lucide-react";

import { screens, steps } from "../content";
import { MemoryChart } from "../art";
import { useTranslation } from "../i18n";
import { PixelPreview } from "../PixelPreview";
import { CardTag } from "../ui";

export function Method() {
  const { t, locale } = useTranslation();
  const [screen, setScreen] = useState(0);
  const active = screens[screen];
  const last = screens.length - 1;
  return (
    <section
      id="metodo"
      className="method-section"
      aria-labelledby="metodo-title"
    >
      <div className="wrap method-layout">
        <div className="method-copy">
          <CardTag>{t("EL MÉTODO")}</CardTag>
          <h2 id="metodo-title">{t("Aprende, recuerda y úsalo.")}</h2>
          <p className="section-lead">
            {t(
              "Lextli junta lo que funciona para aprender vocabulario: recordar en lugar de releer, repasar justo a tiempo y ver cada palabra en uso.",
            )}
          </p>
          <ol className="method-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </li>
            ))}
          </ol>
          <p className="placement-note">
            <Compass size={20} aria-hidden="true" />
            <span>
              {t(
                "¿Ya sabes algo de inglés? Una prueba de ubicación te deja empezar donde te toca, y cada cinco unidades un examen de etapa te dice cómo vas.",
              )}
            </span>
          </p>
        </div>
        <div className="method-preview">
          <div
            className="screen-tabs"
            role="tablist"
            aria-label={t("Explora la app")}
          >
            {screens.map((item, i) => (
              <button
                key={item.file}
                type="button"
                role="tab"
                id={`tab-${i}`}
                aria-controls="screen-panel"
                aria-selected={screen === i}
                tabIndex={screen === i ? 0 : -1}
                onKeyDown={(e) => {
                  if (
                    !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                  )
                    return;
                  e.preventDefault();
                  const target =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? last
                        : (i + (e.key === "ArrowRight" ? 1 : last)) %
                          screens.length;
                  setScreen(target);
                  document.getElementById(`tab-${target}`)?.focus();
                }}
                onClick={() => setScreen(i)}
              >
                {t(item.name)}
              </button>
            ))}
          </div>
          <div
            id="screen-panel"
            role="tabpanel"
            aria-labelledby={`tab-${screen}`}
            className="screen-panel"
          >
            <PixelPreview
              src={`/app/${active.file}.webp`}
              alt={`${t("Captura real de Lextli:")} ${t(active.name)}`}
            />
            <div className="screen-panel__copy">
              <h3>{t(active.title)}</h3>
              <p>{t(active.description)}</p>
              <span className="screen-caption">
                {locale === "es"
                  ? t("Así se ve Lextli · Capturas de la beta")
                  : t("Capturas de la beta en español")}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap memory-row">
        <div className="memory-copy">
          <h3>{t("Por qué repasar a tiempo")}</h3>
          <p>
            {t(
              "Lo que no repasas se va borrando. Cada repaso que llega justo antes del olvido hace que la palabra dure más, así que los repasos se van espaciando.",
            )}
          </p>
          <p>
            {t(
              "Por eso en Lextli nada se marchita: tu jardín solo te avisa qué palabras tienen sed.",
            )}
          </p>
        </div>
        <div className="memory-figure">
          <MemoryChart
            labels={{
              title: t("Cómo se olvida una palabra con y sin repasos"),
              without: t("Sin repasar"),
              with: t("Con repasos a tiempo"),
              review: t("Repaso"),
              memory: t("Recuerdo"),
              time: t("Tiempo"),
            }}
          />
          <small>
            {t("Ilustración del principio; no son datos de Lextli.")}
          </small>
        </div>
      </div>
    </section>
  );
}
