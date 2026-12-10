import { Ban, Check, Compass, Sprout } from "lucide-react";

import { neverSell, roadmap, sustain, ticket } from "../content";
import { useTranslation } from "../i18n";
import { CardTag } from "../ui";

export function Pledge() {
  const { t } = useTranslation();
  return (
    <section
      id="promesa"
      className="pledge-section"
      aria-labelledby="promesa-title"
    >
      <div className="wrap pledge-layout">
        <div className="pledge-intro">
          <CardTag>{t("LA PROMESA")}</CardTag>
          <h2 id="promesa-title">
            {t("Tu aprendizaje no tiene")} {t("por qué pasar por caja.")}
          </h2>
          <p className="section-lead">
            {t(
              "Lextli es gratis para aprender, de principio a fin. Hoy no hay compras ni anuncios; cuando lleguen, solo serán para cosas que no cambian lo que aprendes.",
            )}
          </p>
        </div>
        <figure className="ticket" aria-labelledby="ticket-title">
          <div className="ticket__paper">
            <div id="ticket-title" className="ticket__head">
              <img src="/brand/wordmark.svg" alt="" width="96" height="36" />
              <span>{t("TICKET DE APRENDIZAJE")}</span>
            </div>
            <dl className="ticket__lines">
              {ticket.map((item) => (
                <div key={item}>
                  <dt>{t(item)}</dt>
                  <dd>{t("$0")}</dd>
                </div>
              ))}
              <div className="ticket__none">
                <dt>{t("Vidas o energía")}</dt>
                <dd>{t("No existen")}</dd>
              </div>
              <div className="ticket__total">
                <dt>{t("Total")}</dt>
                <dd>{t("$0.00")}</dd>
              </div>
            </dl>
            <p className="ticket__thanks">{t("¡Gracias por aprender!")}</p>
          </div>
        </figure>
        <div className="pledge-rules">
          <h3>{t("Así pensamos sostener Lextli")}</h3>
          <p>
            {t(
              "Hoy no hay compras ni anuncios. Cuando lleguen, seguirán estas reglas:",
            )}
          </p>
          <ul className="sustain-list">
            {sustain.map((item) => (
              <li key={item.title}>
                <Check size={20} aria-hidden="true" />
                <div>
                  <strong>{t(item.title)}</strong>
                  <span>{t(item.text)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="pledge-never">
          <h3>{t("Lo que nunca vamos a vender")}</h3>
          <ul>
            {neverSell.map((item) => (
              <li key={item}>
                <Ban size={20} aria-hidden="true" />
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  const { t } = useTranslation();
  const icons = [Check, Sprout, Compass];
  return (
    <section
      id="camino"
      className="roadmap-section"
      aria-labelledby="camino-title"
    >
      <div className="wrap">
        <div className="section-head">
          <CardTag>{t("EL CAMINO")}</CardTag>
          <h2 id="camino-title">{t("Lo que viene, sin fechas inventadas.")}</h2>
          <p>
            {t(
              "Explorar no es prometer: lo que está en esa columna puede cambiar o no llegar.",
            )}
          </p>
        </div>
        <div className="roadmap">
          {roadmap.map((column, i) => {
            const Icon = icons[i];
            return (
              <div
                className={`roadmap__column roadmap__column--${i}`}
                key={column.title}
              >
                <h3>
                  <Icon size={20} aria-hidden="true" />
                  {t(column.title)}
                </h3>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
