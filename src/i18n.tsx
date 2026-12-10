import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useId,
} from "react";
import type { ReactNode } from "react";
import { Languages, ChevronDown, Check, Globe2, Sparkles } from "lucide-react";

export const locales = [
  "es",
  "en",
  "fr",
  "ru",
  "pt",
  "it",
  "de",
  "ja",
  "ko",
  "zh",
  "id",
  "km",
] as const;
export type Locale = (typeof locales)[number];
type Preference = Locale | "auto";
const storageKey = "lextli.locale";
const names: Record<Locale, string> = {
  es: "Español",
  en: "English",
  fr: "Français",
  ru: "Русский",
  pt: "Português",
  it: "Italiano",
  de: "Deutsch",
  ja: "日本語",
  ko: "한국어",
  zh: "中文（简体）",
  id: "Bahasa Indonesia",
  km: "ខ្មែរ",
};
const glyphs: Record<Locale, string> = {
  es: "Ñ",
  en: "A",
  fr: "Ç",
  ru: "Я",
  pt: "Ã",
  it: "È",
  de: "Ä",
  ja: "あ",
  ko: "한",
  zh: "文",
  id: "I",
  km: "ក",
};
const column = (
  source: Record<string, readonly string[]>,
  index: number,
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(source).map(([key, values]) => [key, values[index]]),
  );
type Translated = Exclude<Locale, "es">;
// Spanish is the source text and ships in the bundle. Each other catalog is
// its own chunk, fetched only when a visitor needs one of its languages.
const groups: {
  codes: readonly Translated[];
  load: () => Promise<Record<string, readonly string[]>>;
}[] = [
  {
    codes: ["en", "fr", "ru"],
    load: () => import("./messages").then((module) => module.messages),
  },
  {
    codes: ["pt", "it", "de"],
    load: () =>
      import("./messages-extra").then((module) => module.extraMessages),
  },
  {
    codes: ["ja", "ko", "zh", "id", "km"],
    load: () => import("./messages-asia").then((module) => module.asiaMessages),
  },
];
export const catalogs: Partial<Record<Translated, Record<string, string>>> = {};
const catalogReady = (locale: Locale) => locale === "es" || locale in catalogs;
export async function loadCatalog(locale: Locale): Promise<void> {
  if (catalogReady(locale)) return;
  const group = groups.find((entry) =>
    entry.codes.includes(locale as Translated),
  );
  if (!group) return;
  const source = await group.load();
  group.codes.forEach((code, index) => {
    catalogs[code] = column(source, index);
  });
}
const supported = (value: string): value is Locale =>
  locales.includes(value as Locale);

export function browserLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const code = language.toLowerCase().split(/[-_]/)[0];
    const base = code === "in" ? "id" : code;
    if (supported(base)) return base;
  }
  return "es";
}
export function translate(locale: Locale, key: string): string {
  if (locale === "es") return key;
  return catalogs[locale]?.[key] ?? key;
}
function storedPreference(): Preference {
  try {
    const value = localStorage.getItem(storageKey);
    return value && supported(value) ? value : "auto";
  } catch {
    return "auto";
  }
}
const detectLocale = () =>
  browserLocale(navigator.languages ?? [navigator.language]);
/** The language the first paint will use, so main.tsx can fetch it first. */
export function initialLocale(): Locale {
  const preference = storedPreference();
  return preference === "auto" ? detectLocale() : preference;
}
const Context = createContext({
  locale: "es" as Locale,
  preference: "auto" as Preference,
  setPreference: (_value: Preference) => {},
  t: (key: string) => key,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<Preference>(storedPreference);
  const [detected, setDetected] = useState(detectLocale);
  const wanted = preference === "auto" ? detected : preference;
  // While a catalog downloads, the page stays in the language it shows now.
  const [shown, setShown] = useState<Locale>(() =>
    catalogReady(wanted) ? wanted : "es",
  );
  const locale = catalogReady(wanted) ? wanted : shown;
  const t = (key: string) => translate(locale, key);
  useEffect(() => {
    if (catalogReady(wanted)) {
      setShown(wanted);
      return;
    }
    let current = true;
    loadCatalog(wanted).then(
      () => {
        if (current) setShown(wanted);
      },
      () => {
        /* Offline or blocked: keep the language already on screen. */
      },
    );
    return () => {
      current = false;
    };
  }, [wanted]);
  useEffect(() => {
    const update = () => setDetected(detectLocale());
    window.addEventListener("languagechange", update);
    return () => window.removeEventListener("languagechange", update);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = translate(locale, "Lextli · Inglés gratis, a tu ritmo");
    const description = translate(
      locale,
      "Aprende inglés gratis con Lextli: palabras con ejemplos, repasos a tiempo, trivia, crípticos y práctica sin conexión. Sin vidas, sin muros de pago y sin anuncios para seguir.",
    );
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [locale]);
  const change = (value: Preference) => {
    setPreference(value);
    try {
      if (value === "auto") localStorage.removeItem(storageKey);
      else localStorage.setItem(storageKey, value);
    } catch {
      /* The selection still works when browser storage is blocked. */
    }
  };
  return (
    <Context.Provider value={{ locale, preference, setPreference: change, t }}>
      {children}
    </Context.Provider>
  );
}

export const useTranslation = () => useContext(Context);

export function LanguagePicker() {
  const { locale, preference, setPreference, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();
  const values: Preference[] = ["auto", ...locales];
  const [focused, setFocused] = useState(0);
  const show = () => {
    setFocused(Math.max(0, values.indexOf(preference)));
    setOpen(true);
  };
  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  };
  useEffect(() => {
    if (open) options.current[focused]?.focus();
  }, [open, focused]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      className="language-picker"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        className="language-trigger"
        aria-label={t("Idioma de la página")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close() : show())}
        onKeyDown={(event) => {
          if (["ArrowDown", "ArrowUp"].includes(event.key)) {
            event.preventDefault();
            show();
          }
          if (event.key === "Escape") close(true);
        }}
      >
        <Languages size={18} aria-hidden="true" />
        <span className="language-code" key={locale} aria-hidden="true">
          {locale.toUpperCase()}
        </span>
        <ChevronDown
          className="language-chevron"
          size={13}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="language-popover">
          <div className="language-popover__heading">
            <span className="language-popover__icon">
              <Languages size={20} />
            </span>
            <div>
              <strong>{t("Tu mundo, tus palabras.")}</strong>
              <span>{t("Elige cómo explorar Lextli")}</span>
            </div>
          </div>
          <div
            role="listbox"
            id={id}
            aria-label={t("Idioma de la página")}
            className="language-options"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                close(true);
                return;
              }
              const last = values.length - 1;
              const target =
                event.key === "ArrowDown"
                  ? (focused + 1) % values.length
                  : event.key === "ArrowUp"
                    ? (focused + last) % values.length
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? last
                        : -1;
              if (target >= 0) {
                event.preventDefault();
                setFocused(target);
              } else if (event.key.length === 1 && event.key !== " ") {
                const match = values.findIndex((value) =>
                  (value === "auto" ? t("Automático") : names[value])
                    .toLocaleLowerCase(locale)
                    .startsWith(event.key.toLocaleLowerCase(locale)),
                );
                if (match >= 0) {
                  event.preventDefault();
                  setFocused(match);
                }
              }
            }}
          >
            {values.map((value, index) => (
              <button
                key={value}
                type="button"
                role="option"
                lang={value === "auto" ? locale : value}
                ref={(element) => {
                  options.current[index] = element;
                }}
                tabIndex={focused === index ? 0 : -1}
                aria-selected={preference === value}
                onFocus={() => setFocused(index)}
                onClick={() => {
                  setPreference(value);
                  close(true);
                }}
                className={`language-option ${value === "auto" ? "language-option--auto" : ""}`}
              >
                <span className="language-option__symbol" aria-hidden="true">
                  {value === "auto" ? <Globe2 size={19} /> : glyphs[value]}
                </span>
                <span className="language-option__copy">
                  <strong lang={value === "auto" ? locale : value}>
                    {value === "auto" ? t("Automático") : names[value]}
                  </strong>
                  <small>
                    {value === "auto"
                      ? t("Según tu navegador")
                      : value.toUpperCase()}
                  </small>
                </span>
                <span className="language-option__check" aria-hidden="true">
                  {preference === value && <Check size={16} />}
                </span>
              </button>
            ))}
          </div>
          <div className="language-popover__footer">
            <Sparkles size={14} aria-hidden="true" />
            {t("Tu ritmo no cambia.")}
          </div>
        </div>
      )}
    </div>
  );
}
