import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";

import { LocaleProvider, LanguagePicker, useTranslation } from "./i18n";
import { faqs, m } from "./content";
import { CardTag, GooglePlayButton, LotiImage, MotionContext } from "./ui";
import { Hero } from "./sections/Hero";
import { Board } from "./sections/Board";
import { Method } from "./sections/Method";
import { Demo } from "./sections/Demo";
import { Games } from "./sections/Games";
import { Cast } from "./sections/Cast";
import { Pledge, Roadmap } from "./sections/Pledge";

const navigation = [
  { href: "#metodo", label: m("Método") },
  { href: "#juegos", label: m("Juegos") },
  { href: "#elenco", label: m("Elenco") },
  { href: "#promesa", label: m("Promesa") },
  { href: "#preguntas", label: m("Preguntas") },
];

export default function App() {
  return (
    <LocaleProvider>
      <Landing />
    </LocaleProvider>
  );
}

function Landing() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastIntro, setPastIntro] = useState(false);
  const intro = useRef<HTMLElement>(null);
  const homeLink = useRef<HTMLAnchorElement>(null);
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const modal = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setPastIntro(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    if (intro.current) observer.observe(intro.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!query.matches);
    query.addEventListener("change", update);
    // Illustrations settle in once; text is never hidden while it loads.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px 40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      query.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  function openBeta() {
    opener.current = document.activeElement as HTMLElement;
    modal.current?.showModal();
    document.body.style.overflow = "hidden";
    setMenuOpen(false);
  }
  function closeBeta() {
    modal.current?.close();
    document.body.style.overflow = "";
    opener.current?.focus();
  }

  return (
    <MotionContext.Provider value={motion}>
      <a href="#contenido" className="skip-link">
        {t("Saltar al contenido")}
      </a>
      <div className="site-header-shell">
        <header className="site-header wrap">
          <a
            ref={homeLink}
            className="brand"
            href="#"
            aria-label={t("Lextli, inicio")}
          >
            <img
              src="/brand/wordmark.svg"
              alt="lextli"
              width="112"
              height="42"
            />
          </a>
          <nav
            className={menuOpen ? "main-nav open" : "main-nav"}
            id="navigation"
            aria-label={t("Navegación principal")}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguagePicker />
            <button
              className="button small primary header-cta"
              onClick={openBeta}
            >
              {t("Conoce la beta")}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? t("Cerrar menú") : t("Abrir menú")}
              aria-expanded={menuOpen}
              aria-controls="navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </button>
          </div>
        </header>
      </div>
      <main id="contenido">
        <Hero heroRef={intro} onBeta={openBeta} />
        <Board />
        <Method />
        <Demo />
        <Games />
        <Cast />
        <Pledge />
        <Roadmap />
        <section
          id="preguntas"
          className="faq-section"
          aria-labelledby="preguntas-title"
        >
          <div className="wrap faq-layout">
            <div className="faq-heading">
              <CardTag>{t("LAS PREGUNTAS")}</CardTag>
              <h2 id="preguntas-title">
                {t("La curiosidad")} {t("es bienvenida.")}
              </h2>
              <LotiImage
                name="expression-thinking"
                alt={t("Loti pensando")}
                width="150"
                height="150"
                loading="lazy"
              />
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {t(question)}
                    <ChevronDown size={21} aria-hidden="true" />
                  </summary>
                  <p>{t(answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="closing-section" aria-labelledby="closing-title">
          <div className="wrap closing-inner">
            <LotiImage
              className="closing-loti"
              name="expression-happy"
              alt=""
              width="132"
              height="132"
              loading="lazy"
            />
            <h2 id="closing-title">
              {t("Tu próximo «hello»")} {t("puede abrir")} {t("mucho.")}
            </h2>
            <p>{t("Empieza por una palabra. Lo demás, paso a paso.")}</p>
            <div className="closing-actions">
              <a href="#prueba" className="button cream">
                {t("Vamos a empezar")}{" "}
                <ArrowRight size={20} aria-hidden="true" />
              </a>
              <GooglePlayButton onClick={openBeta} />
            </div>
            <span className="closing-small">
              {t("Con cariño, desde México. Con Loti, a donde quieras.")}
            </span>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <a href="#" className="brand">
              <img
                src="/brand/wordmark.svg"
                width="112"
                height="42"
                alt={t("Lextli, volver al inicio")}
              />
            </a>
            <p>{t("Tu inglés. Tu ritmo. Tu mundo.")}</p>
          </div>
          <nav className="footer-links" aria-label={t("Explora la página")}>
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {t(item.label)}
              </a>
            ))}
            <a href="#camino">{t("Hoja de ruta")}</a>
          </nav>
          <div className="footer-links">
            <button type="button" onClick={openBeta}>
              {t("Estado de la beta")}{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
            <a href="https://lextli-kit.vercel.app/privacidad" rel="noopener">
              {t("Aviso de privacidad")}{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()}{" "}
            {t("Lextli · Hecho para seguir creciendo.")}
          </span>
          <button
            type="button"
            aria-pressed={!motion}
            onClick={() => setMotion(!motion)}
          >
            {motion ? (
              <Pause size={14} aria-hidden="true" />
            ) : (
              <Play size={14} aria-hidden="true" />
            )}{" "}
            {motion ? t("Pausar animaciones") : t("Activar animaciones")}
          </button>
          <span>
            {t("Hecho en México")} <Heart size={13} aria-hidden="true" />
          </span>
        </div>
      </footer>
      <button
        type="button"
        className="back-to-top"
        data-visible={pastIntro && !menuOpen}
        aria-hidden={!pastIntro || menuOpen}
        tabIndex={pastIntro && !menuOpen ? 0 : -1}
        aria-label={t("Volver arriba")}
        title={t("Volver arriba")}
        onClick={() => {
          homeLink.current?.focus({ preventScroll: true });
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: motion ? "smooth" : "instant",
          });
        }}
      >
        <ArrowUp size={22} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <dialog
        ref={modal}
        className="beta-dialog"
        aria-label={t("Estado de la beta de Lextli")}
        onCancel={(e) => {
          e.preventDefault();
          closeBeta();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeBeta();
        }}
      >
        <div className="beta-content">
          <button
            className="dialog-close"
            onClick={closeBeta}
            aria-label={t("Cerrar")}
          >
            <X aria-hidden="true" />
          </button>
          <LotiImage
            name="expression-happy"
            alt={t("Loti te da la bienvenida")}
            width="120"
            height="120"
          />
          <h2>
            {t("Nos vemos")} {t("muy pronto.")}
          </h2>
          <p>
            {t(
              "Lextli está en beta para Android. La descarga pública todavía no está disponible aquí.",
            )}
          </p>
          <p>
            {t(
              "Puedes conocer la experiencia con tres palabras, sin registrarte.",
            )}
          </p>
          <button
            className="button primary"
            onClick={() => {
              closeBeta();
              document
                .getElementById("prueba")
                ?.scrollIntoView({ behavior: motion ? "smooth" : "instant" });
            }}
          >
            {t("Probar la práctica")}{" "}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <small>{t("Sin lista de espera ni datos personales.")}</small>
        </div>
      </dialog>
    </MotionContext.Provider>
  );
}
