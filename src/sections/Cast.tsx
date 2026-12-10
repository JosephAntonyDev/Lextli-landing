import { useState } from "react";
import { Check } from "lucide-react";

import { cast } from "../content";
import { m } from "../content";
import { useTranslation } from "../i18n";
import { CardTag, LotiImage, VoiceButton, useVoice } from "../ui";

const accessories = [
  { id: "accessory-book", name: m("Leemos"), alt: m("con su libro") },
  {
    id: "accessory-headphones",
    name: m("Escuchamos"),
    alt: m("escuchando con audífonos"),
  },
  {
    id: "accessory-marigolds",
    name: m("Florecemos"),
    alt: m("con flores de cempasúchil"),
  },
];

export function Cast() {
  const { t, locale } = useTranslation();
  const voice = useVoice();
  const [accessory, setAccessory] = useState(accessories[0]);
  const [loti, ...friends] = cast;
  const meaning = (text: string) =>
    locale === "en" ? null : (
      <span className="greeting__meaning">{t(text)}</span>
    );
  return (
    <section
      id="elenco"
      className="cast-section"
      aria-labelledby="elenco-title"
    >
      <div className="wrap">
        <div className="section-head">
          <CardTag>{t("EL ELENCO")}</CardTag>
          <h2 id="elenco-title">{t("Aprendes en buena compañía.")}</h2>
          <p>
            {t(
              "Loti cuida el canal; sus amigos conducen la trivia y le ponen voz a las frases. Sus voces se generaron para Lextli y, ya descargadas, suenan sin internet.",
            )}
          </p>
        </div>
        <article className="loti-feature" id="loti" aria-labelledby="loti-name">
          <div className="loti-stage">
            <span className="loti-circle" aria-hidden="true" />
            <LotiImage
              key={accessory.id}
              name={accessory.id}
              alt={`Loti: ${t(accessory.alt)}`}
              width="400"
              height="400"
              loading="lazy"
            />
            <span className="loti-stage-note">
              {t("Mexicana de origen.")} {t("Curiosa por naturaleza.")}
            </span>
          </div>
          <div className="loti-copy">
            <h3 id="loti-name">
              {t("Mucho gusto.")} {t("Poquita prisa.")}
            </h3>
            <p className="loti-role">Loti · {t(loti.role)}</p>
            <p>{t(loti.bio)}</p>
            <blockquote className="greeting greeting--large">
              <VoiceButton
                id={loti.id}
                name={loti.name}
                playing={voice.playing === loti.id}
                onToggle={voice.toggle}
              />
              <p>
                <span lang="en">“{loti.greeting}”</span>
                {meaning(loti.meaning)}
              </p>
            </blockquote>
            <p className="loti-signature">{t("¿Qué hacemos hoy?")}</p>
            <div
              className="accessory-picker"
              role="group"
              aria-label={t("Elige el accesorio de Loti")}
            >
              {accessories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={accessory.id === item.id}
                  onClick={() => setAccessory(item)}
                >
                  {t(item.name)}
                  {accessory.id === item.id && (
                    <Check size={15} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </article>
        <ul className="friends">
          {friends.map((member) => (
            <li key={member.id} className="friend-card">
              <img
                className="friend-card__face"
                src={`/cast/${member.id}.webp`}
                alt=""
                width="132"
                height="132"
                loading="lazy"
                decoding="async"
              />
              <h3>{member.name}</h3>
              <p className="friend-card__role">{t(member.role)}</p>
              <p className="friend-card__bio">{t(member.bio)}</p>
              <blockquote className="greeting">
                <VoiceButton
                  id={member.id}
                  name={member.name}
                  playing={voice.playing === member.id}
                  onToggle={voice.toggle}
                />
                <p>
                  <span lang="en">“{member.greeting}”</span>
                  {meaning(member.meaning)}
                </p>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
