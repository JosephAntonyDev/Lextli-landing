# Lextli · Landing

- **Primera versión:** 5 de noviembre de 2026.
- **Rediseño completo:** 10 de diciembre de 2026.
- **Tecnología:** React + TypeScript + Vite, con la identidad **Brote** del kit de Lextli.

## Ejecutar

Requiere Node 22.12+ (verificado con Node 24).

```sh
npm ci
npm run dev
```

Vite imprime el puerto disponible. Para elegirlo: `npm run dev -- --port 5176 --strictPort`.

```sh
npm run test
npm run build
npm run preview
```

El resultado publicable está en `dist/`. No requiere servidor de aplicación, base de datos, Firebase ni secretos, y puede alojarse como sitio estático. La configuración de la revisión privada de Sites está en `.openai/hosting.json`.

**Publicación pendiente:** el sitio de revisión se registró, pero aún no se ha subido código ni desplegado. La revisión automática rechazó la transferencia externa hasta contar con autorización explícita para ese destino. Que el manifiesto tenga un identificador no significa que el sitio esté publicado.

## Propuesta y recorrido

**«Inglés gratis. De verdad.»** La página explica qué hace Lextli, deja probarlo y promete en público lo que nunca se cobrará. Cada sección responde una duda:

| Sección                       | Qué responde                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Portada                       | Qué es: inglés gratis, sin vidas ni muros de pago. Abanico de cartas de lotería con Loti, cifras reales del contenido y botón de beta. |
| Lo que no vas a encontrar     | Vidas, energía, anuncios para seguir y muros de pago, tachados.                                                                        |
| Todo Lextli cabe en una tabla | 16 cartas originales sobre lo que la app ya hace. Al marcar una línea, «¡Lotería!».                                                    |
| Método                        | Aprender, recordar (FSRS-6, con gráfica de memoria) y usar. Pestañas con capturas reales de la beta.                                   |
| Prueba                        | Tres palabras con voz del navegador, errores que se pueden corregir y reinicio.                                                        |
| Juegos                        | Rueda de trivia, Crípticos (con un críptico de muestra que se puede resolver), Enigmas y Clasificatoria con sus seis piedras.          |
| Elenco                        | Loti y sus cinco amigos, con saludo en audio y accesorios de Loti.                                                                     |
| La promesa                    | Ticket de $0 por aprender, lo que nunca se vende y cómo se piensa sostener Lextli.                                                     |
| Hoja de ruta                  | Lo que viene, sin fechas inventadas.                                                                                                   |
| Preguntas                     | Incluye «¿Loti es una IA?» y cómo se sostendrá Lextli si aprender es gratis.                                                           |
| Cierre                        | Llamada a la beta y botón «Próximamente en Google Play», que abre el estado de la beta y no enlaza a una descarga que aún no existe.   |

La cabecera es fija y tiene menú móvil, selector de idioma y botón «Volver arriba». Hay control de animaciones en el pie y un diálogo nativo con el estado de la beta.

La práctica y el críptico son demostraciones locales: no crean cuenta, no envían respuestas ni modifican el progreso de la app. No hay formulario, analítica, cookies propias ni lista de espera. La infraestructura de hosting puede gestionar su propia autenticación y registros.

**Reglas de contenido:**

- No se presenta como disponible la conversación con IA.
- No se inventan testimonios, cifras de usuarios ni certificaciones.
- Las voces se presentan como sintéticas.
- Las capturas son de la beta real.
- La promesa de que el cacao y el jade «se ganan jugando y no se venden» es pública. Cualquier cambio en la monetización debe respetarla (ver `../docs/MONETIZACION.md` y `../docs/MONETIZACION_IDEAS_2026-12.md`).

## Estructura

**Código (`src/`):**

| Archivo o carpeta | Contenido                                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `App.tsx`         | Cabecera, banda «Lo que no vas a encontrar», preguntas, cierre, pie y diálogo.                                                                               |
| `sections/`       | Una sección por archivo: `Hero`, `Board`, `Method`, `Demo`, `Games`, `Cast` y `Pledge` (promesa y hoja de ruta).                                             |
| `content.ts`      | Datos: cartas, pestañas del método, juegos, elenco y preguntas. Los textos van envueltos en `m("…")` para que la extracción de claves los encuentre.         |
| `ui.tsx`          | Piezas compartidas: etiqueta de carta, imagen de Loti, botón de Google Play y reproductor de voces (un solo `Audio`, así una voz nueva detiene la anterior). |
| `art.tsx`         | Ilustraciones SVG en código: gráfica de memoria, ruleta, tarjetas, etc.                                                                                      |
| `styles.css`      | Composición completa. `brand.css` copia los tokens de `../Lextli_Kit/public/assets/brote/tokens.css`.                                                        |

**Recursos (`public/`):**

| Carpeta                | Contenido                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| `public/app`           | Siete capturas WebP de la beta: actualizarlas cuando cambie el producto.                                        |
| `public/cast`          | Retratos del elenco.                                                                                            |
| `public/voices`        | Saludos del elenco: el mismo audio sintético que reproduce la app, copiado de `../lextli_mobile/assets/voices`. |
| `public/league`        | Piedras y monedas de la Clasificatoria.                                                                         |
| `public/loti/stickers` | Estampas de Loti, cada una con su versión `-still` sin animación.                                               |

**Imagen para redes (`public/og.png`, 1200 × 630, 47 KB):**

- Se generó desde la propia portada: un script oculta todo salvo el titular y el abanico, añade un marco y se captura con Edge sin interfaz.
- La misma imagen está en el kit (`public/marketing/og-landing-1200x630.png`).
- `index.html` la referencia con ruta relativa porque aún no hay dominio. Al tenerlo, cambiar `og:image` por la URL absoluta: algunas redes no aceptan rutas relativas.

**Excepciones y detalles conocidos:**

- **Postura `accessory-book`:** corrige las patas delanteras duplicadas del SVG exportado. `node scripts/fix-loti-book.mjs` regenera la corrección desde el kit, con su variante estática.
- **Pausar animaciones:** el botón del pie también cambia los SVG por sus versiones estáticas, porque pausar el CSS no detiene las animaciones internas de un SVG.
- **Movimiento reducido:** la preferencia del sistema desactiva las animaciones.

## Idiomas, audio y dispositivo

**Idiomas disponibles:** doce: español, inglés, francés, ruso, portugués, italiano, alemán, japonés, coreano, chino simplificado, indonesio y jemer.

**Catálogos:**

| Archivo                 | Idiomas                                              |
| ----------------------- | ---------------------------------------------------- |
| `src/messages.ts`       | Inglés, francés y ruso; también define `MessageKey`. |
| `src/messages-extra.ts` | Portugués, italiano y alemán.                        |
| `src/messages-asia.ts`  | Japonés, coreano, chino, indonesio y jemer.          |

- **Claves:** el texto español es la clave. TypeScript y una prueba exigen que cada catálogo tenga todas las claves.
- **Carga:** cada catálogo se descarga como un archivo aparte (código dividido). El español va en el paquete principal; los demás idiomas se piden solo si se necesitan. `main.tsx` descarga el idioma inicial antes de pintar la página, así que no aparece el español un instante. Al cambiar de idioma, la página sigue en el actual hasta que llega el nuevo. Si no hay red, se queda en el idioma que ya muestra.
- **Añadir idiomas:** ampliar `locales`, `names`, `glyphs` y `groups` en `src/i18n.tsx`, y completar todas las traducciones.
- **Revisión:** los textos nuevos de diciembre se tradujeron con ayuda de IA y se validaron automáticamente (claves, números, nombres propios). Necesitan revisión de hablantes nativos antes de una campaña pública.
- **Detección:** se usa el primer idioma compatible de `navigator.languages`, incluidas variantes como `pt-BR`, `zh-Hans-CN` o `in-ID`; si ninguno coincide, se usa español. La selección manual se guarda en `localStorage` (`lextli.locale`), y «Automático» la borra. Se actualizan `html.lang`, el título y los metadatos, pero no hay rutas multilingües prerenderizadas.
- **Selector:** se puede usar con teclado (flechas, Home/End, inicial), se cierra con Escape o al pulsar fuera, y no usa servicios de traducción.
- **Tipografía:** `src/localization.css` adapta fuentes, interlineado y saltos de línea en japonés, coreano, chino y jemer, con fuentes del sistema.

**Audio:**

- **Práctica:** usa la voz del navegador (`src/useSpeech.ts`), así que depende del dispositivo. La frase sigue legible si no hay voz.
- **Elenco:** los saludos son archivos MP3 de la app. Ninguno usa IA en el navegador.

**Teléfono:** `src/PixelPreview.tsx` monta la captura en un modelo original inspirado en las proporciones del Pixel 9 Pro XL. **No es CAD oficial de Google.** Se hizo con Blender 5.1.2; las fuentes están en `assets/device/README.md`.

## Rendimiento

- **Sin dependencias pesadas:** ni WebGL, ni vídeo de fondo, ni librería de animaciones.
- **Animaciones:** CSS de opacidad y transformación; `IntersectionObserver` para las entradas.
- **Recursos:** fuentes WOFF2 locales y carga diferida de imágenes.

**Medición del 10 de diciembre:**

| Recurso                               | Peso (gzip) |
| ------------------------------------- | ----------- |
| JavaScript principal                  | 88 KB       |
| CSS                                   | 10 KB       |
| Catálogo inglés, francés y ruso       | 28 KB       |
| Catálogo portugués, italiano y alemán | 23 KB       |
| Catálogo asiático                     | 45 KB       |

Antes de dividir los catálogos, el JavaScript principal pesaba 183 KB. Esto no es una medición de Core Web Vitals.

## Accesibilidad

**Auditoría WCAG 2.1 AA del 10 de diciembre:**

- **Contraste:** todos los textos alcanzan el mínimo.
- **Imágenes:** todas tienen `alt`; las decorativas, vacío.
- **Formularios y controles:** todos tienen nombre o etiqueta.
- **Títulos:** un único H1, sin saltos de nivel.
- **Navegación:** regiones con nombre y enlace para saltar al contenido.
- **Objetivos táctiles:** de 24 px o más.
- **Diálogo:** nativo; se cierra con Escape y devuelve el foco.
- **Animaciones:** se pueden pausar.
- **Ancho mínimo:** a 320 px no hay desplazamiento horizontal.

**Corregido en la auditoría:** el anillo de foco terracota no se veía sobre la tabla ni sobre la franja de cierre, que también son terracota. Ahí ahora es crema.

**Pendiente:** probar con lectores de pantalla reales (NVDA, TalkBack, VoiceOver) y en teléfonos físicos.

## Antes del lanzamiento público

1. Sustituir el aviso de beta por el enlace real y aprobado de Google Play cuando exista.
2. Configurar el dominio definitivo, la URL canónica, `og:image` absoluta y el sitemap.
3. Añadir la política de privacidad y el contacto definitivo si se incorporan formularios, analítica o servicios que recojan datos.
4. Revisar las traducciones nuevas con hablantes nativos.
5. Si se añade una lista de espera, implementar envío real, consentimiento, validación y errores; no simular registros.

## Verificación del rediseño (10 de diciembre de 2026)

- **TypeScript y build:** `npm run build` (TypeScript y compilación de producción) sin avisos.
- **Pruebas:** 25 pruebas de Vitest y Testing Library (`npm run test -- --maxWorkers=1 --testTimeout=20000`):
  - práctica, tabla de lotería, críptico, menú, pestañas y diálogo;
  - selector, persistencia y detección regional de idioma;
  - catálogos completos;
  - práctica en ocho idiomas;
  - ciclo de audio.
- **Revisión visual:**
  - Capturas con Edge sin interfaz a 390, 768, 1024 y 1440 px.
  - Sin desbordamiento horizontal a 320 px.
  - Alemán, coreano, japonés, jemer y ruso revisados en las secciones con más texto.

## Referencias

- [Documentación de Vite](https://vite.dev/guide/).
- [Carga de voces y evento voiceschanged](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event).
- [Preferencia de movimiento reducido](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).
- Kit, estado del producto y monetización: `../Lextli_Kit/README.md`, `../README.md` y `../docs/MONETIZACION*.md`.
