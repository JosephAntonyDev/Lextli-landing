// Spanish is the source language. Wrap every visible string in m() so the
// catalog check can find it; components translate it with t() when rendering.
export const m = <T extends string>(text: T) => text;

export const lessons = [
  {
    word: "grow",
    sentence: "Little by little, we grow.",
    translation: m("Poco a poco, crecemos."),
    choices: [m("crecer"), m("olvidar"), m("correr")],
    answer: 0,
  },
  {
    word: "remember",
    sentence: "I remember this word.",
    translation: m("Recuerdo esta palabra."),
    choices: [m("descansar"), m("recordar"), m("escribir")],
    answer: 1,
  },
  {
    word: "together",
    sentence: "We learn together.",
    translation: m("Aprendemos juntos."),
    choices: [m("mañana"), m("siempre"), m("juntos")],
    answer: 2,
  },
];

export type CardArt =
  | { kind: "sticker"; file: string }
  | { kind: "image"; src: string }
  | { kind: "wheel" | "tiles" | "enigma" | "price" };

export type BoardCard = { name: string; text: string; art: CardArt };

/** The landing's lotería board: one card for each thing the beta already has. */
export const board: { row: string; cards: BoardCard[] }[] = [
  {
    row: m("Aprende"),
    cards: [
      {
        name: m("LA PALABRA"),
        text: m(
          "3,120 palabras en 156 unidades, cada una con ejemplos reales.",
        ),
        art: { kind: "sticker", file: "estudio-01" },
      },
      {
        name: m("LA MEMORIA"),
        text: m(
          "FSRS-6 te pregunta cada palabra justo antes de que se te olvide.",
        ),
        art: { kind: "sticker", file: "estudio-04" },
      },
      {
        name: m("EL LIBRO"),
        text: m("20 lecturas y diálogos hechos con palabras que ya conoces."),
        art: { kind: "sticker", file: "estudio-08" },
      },
      {
        name: m("LOS AUDÍFONOS"),
        text: m("Frases para entender de oído, a velocidad normal o lenta."),
        art: { kind: "sticker", file: "estudio-03" },
      },
    ],
  },
  {
    row: m("Juega"),
    cards: [
      {
        name: m("LA RUEDA"),
        text: m("900 preguntas de trivia: contra Loti, por turnos o en vivo."),
        art: { kind: "wheel" },
      },
      {
        name: m("EL CRÍPTICO"),
        text: m("Una palabra escondida al día, la misma para todos."),
        art: { kind: "tiles" },
      },
      {
        name: m("EL ENIGMA"),
        text: m("Casos de lógica en inglés para pensar sin reloj."),
        art: { kind: "enigma" },
      },
      {
        name: m("LA CORONA"),
        text: m("Sube de piedra en la Clasificatoria jugando, nunca pagando."),
        art: { kind: "image", src: "/league/stone-corona.webp" },
      },
    ],
  },
  {
    row: m("Te acompaña"),
    cards: [
      {
        name: m("LA AJOLOTA"),
        text: m("Loti cuida el canal y nunca te regaña por volver tarde."),
        art: { kind: "sticker", file: "canal-01" },
      },
      {
        name: m("LAS VOCES"),
        text: m("6,250 audios de Loti y sus amigos que suenan sin internet."),
        art: { kind: "sticker", file: "fiesta-01" },
      },
      {
        name: m("EL ÁLBUM"),
        text: m("24 estampas que se ganan practicando. Ninguna se vende."),
        art: { kind: "sticker", file: "fiesta-05" },
      },
      {
        name: m("EL JARDÍN"),
        text: m("Tus palabras nunca se marchitan: solo tienen sed de repaso."),
        art: { kind: "sticker", file: "canal-04" },
      },
    ],
  },
  {
    row: m("Te respeta"),
    cards: [
      {
        name: m("LA TRAJINERA"),
        text: m("Tu práctica descargada viaja contigo, también sin señal."),
        art: { kind: "sticker", file: "canal-02" },
      },
      {
        name: m("LA LUNA"),
        text: m("¿Te interrumpieron? Tu sesión sigue donde la dejaste."),
        art: { kind: "sticker", file: "canal-07" },
      },
      {
        name: m("EL GUIÑO"),
        text: m("Equivocarte no cuesta vidas, energía ni anuncios."),
        art: { kind: "sticker", file: "fiesta-02" },
      },
      {
        name: m("EL PRECIO"),
        text: m("$0 por aprender, repasar y avanzar. Es nuestra regla."),
        art: { kind: "price" },
      },
    ],
  },
];

export const screens = [
  {
    name: m("Tu camino"),
    file: "home-light",
    title: m("Cada palabra abre un camino."),
    description: m(
      "Un recorrido por pequeñas unidades. Entra, practica un poco y vuelve cuando puedas.",
    ),
  },
  {
    name: m("Tu práctica"),
    file: "session-light",
    title: m("Apréndela. Recuérdala. Úsala."),
    description: m(
      "Escucha, escribe y conecta palabras con su significado. El repaso se adapta a lo que recuerdas.",
    ),
  },
  {
    name: m("Tu jardín"),
    file: "memory-light",
    title: m("Nada se marchita. Solo tiene sed."),
    description: m(
      "El panel de memoria te dice qué repasar y por qué, palabra por palabra.",
    ),
  },
  {
    name: m("Tus lecturas"),
    file: "reading-dialogue-light",
    title: m("Lee lo que ya sabes."),
    description: m(
      "Lecturas y diálogos cortos con las palabras de tus primeras unidades.",
    ),
  },
  {
    name: m("De oído"),
    file: "listen-light",
    title: m("Entiende sin leer."),
    description: m(
      "Frases con palabras que conoces. Puedes bajar la velocidad, ver la transcripción o decir que ahora no puedes escuchar.",
    ),
  },
];

export const steps = [
  {
    title: m("Descubre"),
    text: m(
      "Cada palabra llega con ejemplos de la vida diaria, de viaje o de software, y con su audio. Hay siete formas de practicar, desde elegir hasta decirla en voz alta.",
    ),
  },
  {
    title: m("Recuerda"),
    text: m(
      "FSRS-6, el algoritmo de repaso de código abierto que también usa Anki, calcula cuándo volver a preguntarte cada palabra.",
    ),
  },
  {
    title: m("Úsalo"),
    text: m(
      "Lee lecturas y diálogos hechos con lo que ya aprendiste y entrena el oído con frases a velocidad normal o lenta.",
    ),
  },
  {
    title: m("Retoma"),
    text: m(
      "Si te interrumpen, la sesión te espera en la misma pregunta, aunque cierres la app o apagues el teléfono.",
    ),
  },
];

export type CastMember = {
  id: "loti" | "joseph" | "alleks" | "kaisei" | "anita" | "charly";
  name: string;
  role: string;
  bio: string;
  greeting: string;
  meaning: string;
};

export const cast: CastMember[] = [
  {
    id: "loti",
    name: "Loti",
    role: m("Conduce Naturaleza y Mundo"),
    bio: m(
      "La ajolota que cuida el canal. Curiosa, juguetona y paciente: nunca te regaña por volver tarde.",
    ),
    greeting: "Hi! I'm Loti. Let's water some words today!",
    meaning: m("¡Hola! Soy Loti. ¡Hoy vamos a regar unas palabras!"),
  },
  {
    id: "joseph",
    name: "Joseph",
    role: m("Conduce Ciencia"),
    bio: m(
      "Piensa en todo. Le encantan la lógica y la creatividad, y siempre trae una idea nueva.",
    ),
    greeting: "Hey, I'm Joseph. I've got an idea for every word.",
    meaning: m("Hola, soy Joseph. Tengo una idea para cada palabra."),
  },
  {
    id: "alleks",
    name: "Alleks",
    role: m("Conduce Arte y Cine y música"),
    bio: m(
      "Tímido al principio, platicador cuando agarra confianza. Dibuja y pinta todo lo que aprende.",
    ),
    greeting: "Hi... I'm Alleks. I like to draw what I learn.",
    meaning: m("Hola… Soy Alleks. Me gusta dibujar lo que aprendo."),
  },
  {
    id: "kaisei",
    name: "Kaisei",
    role: m("Conduce Cuerpo y salud"),
    bio: m(
      "Enfermera, hiperactiva y alegre. Ama dibujar y hacer manualidades; nunca está quieta.",
    ),
    greeting: "Hiii! I'm Kaisei! Ready? Let's go, let's go!",
    meaning: m("¡Holaaa! ¡Soy Kaisei! ¿Todo listo? ¡Vamos, vamos!"),
  },
  {
    id: "anita",
    name: "Anita",
    role: m("Conduce Anime y Deportes"),
    bio: m(
      "Tranquila, pero de carácter fuerte. Corre, ama el anime y su inglés anda por el C1.",
    ),
    greeting: "Hey, I'm Anita. Breathe. We'll take it one lap at a time.",
    meaning: m("Hola, soy Anita. Respira. Vamos vuelta por vuelta."),
  },
  {
    id: "charly",
    name: "Charly",
    role: m("Conduce Videojuegos"),
    bio: m(
      "Bajito, amiguero y de buen corazón. Ingeniero de software y jugador empedernido.",
    ),
    greeting:
      "Oh, hey! I'm Charly. Every word is one more level. Ready, player one?",
    meaning: m(
      "¡Ah, hola! Soy Charly. Cada palabra es un nivel más. ¿Empezamos, jugador uno?",
    ),
  },
];

export const stones = [
  { id: "obsidiana", name: m("Obsidiana") },
  { id: "ambar", name: m("Ámbar") },
  { id: "turquesa", name: m("Turquesa") },
  { id: "jade", name: m("Jade") },
  { id: "opalo", name: m("Ópalo") },
  { id: "corona", name: m("Corona") },
];

export const ticket = [
  m("Lecciones y unidades"),
  m("Repasos con FSRS-6"),
  m("Lecturas y diálogos"),
  m("Audios descargables"),
  m("Rueda, Crípticos y Enigmas"),
  m("Clasificatoria"),
];

export const sustain = [
  {
    title: m("Cosméticos opcionales"),
    text: m(
      "Atuendos para Loti, marcos y temas, con precio claro y sin cajas sorpresa.",
    ),
  },
  {
    title: m("Apoyo voluntario"),
    text: m(
      "Si Lextli te sirve y puedes, podrás apoyarlo y llevar un distintivo. Nada más cambia.",
    ),
  },
  {
    title: m("Patrocinios con causa"),
    text: m(
      "Temporadas o torneos con patrocinador, anunciados fuera de las lecciones.",
    ),
  },
  {
    title: m("Anuncios contados"),
    text: m(
      "Solo si tú eliges ver uno, a cambio de un cosmético. Nunca en una lección, un repaso o una partida.",
    ),
  },
];

export const neverSell = [
  m("Vidas, energía o tiempos de espera"),
  m("Lecciones, repasos o respuestas"),
  m("Sobres o estampas del álbum"),
  m("Puntos, rango o escudos de la Clasificatoria"),
];

export const roadmap = [
  {
    title: m("Hoy, en la beta"),
    items: [
      m("156 unidades con prueba de ubicación y exámenes de etapa"),
      m("La Rueda, Crípticos, Enigmas y Clasificatoria"),
      m("Audio por unidad que suena sin internet"),
      m("Respaldo en archivo, modo claro y oscuro"),
      m("La app en español e inglés"),
    ],
  },
  {
    title: m("En camino"),
    items: [
      m("Llegar a Google Play"),
      m("Lecturas y diálogos para las siguientes 2,000 palabras"),
      m("Escritura breve con correcciones"),
    ],
  },
  {
    title: m("Explorando"),
    items: [
      m("Un tutor opcional con IA que explique tus errores"),
      m("Conversación y juegos de rol en inglés"),
      m("Grupos y familias con metas compartidas"),
      m("Herramientas para docentes y comunidades"),
      m("Cosméticos para Loti"),
    ],
  },
];

export const faqs = [
  [
    m("¿Tengo que pagar para seguir aprendiendo?"),
    m(
      "No. Aprender, repasar y avanzar en tu recorrido no depende de pagar. Tampoco necesitas ver un anuncio para continuar. Queremos que lo opcional sea la personalización, nunca tu aprendizaje.",
    ),
  ],
  [
    m("¿Cómo se va a sostener Lextli si aprender es gratis?"),
    m(
      "Con cosas opcionales que no tocan tu aprendizaje: cosméticos con precio claro, un distintivo de apoyo voluntario, patrocinios fuera de las lecciones y, quizá, anuncios que solo ves si tú quieres. Hoy no hay nada de eso: primero queremos que Lextli te sirva.",
    ),
  ],
  [
    m("¿La Clasificatoria es pagar para ganar?"),
    m(
      "No. El cacao y el jade se ganan jugando y no se venden, ni por dinero ni a cambio de anuncios. Si algún día se vende algo para el competitivo, será solo de adorno: marcos, emblemas o colores.",
    ),
  ],
  [
    m("¿De verdad funciona sin internet?"),
    m(
      "Puedes estudiar el contenido instalado, repasar, retomar una sesión y escuchar las voces que ya descargaste. Para iniciar sesión, sincronizar, descargar voces nuevas o jugar en vivo sí necesitas conexión.",
    ),
  ],
  [
    m("¿Puedo empezar desde cero?"),
    m(
      "Sí. El recorrido empieza con vocabulario general y ejemplos en contexto. Si ya sabes algo, una prueba de ubicación te deja empezar más adelante. También hay paquetes de viajes y software.",
    ),
  ],
  [
    m("¿Qué pasa si dejo una lección a medias?"),
    m(
      "Puedes volver a la actividad donde la dejaste o empezar de nuevo. Una llamada, el transporte o un día ocupado no tienen por qué borrar lo que ya hiciste.",
    ),
  ],
  [
    m("¿Quién pone las voces?"),
    m(
      "Las voces de Loti y sus amigos se generaron con síntesis de voz para Lextli: 6,250 audios que se descargan por unidad y suenan sin internet. Lo que no tiene audio lo lee la voz de tu teléfono.",
    ),
  ],
  [
    m("¿Ya puedo descargar Lextli?"),
    m(
      "Lextli está en beta para Android. Aún no anunciamos aquí una descarga pública. Mientras preparamos ese paso, puedes probar la práctica interactiva de esta página sin crear una cuenta.",
    ),
  ],
  [
    m("¿Loti es una inteligencia artificial?"),
    m(
      "No. Loti es nuestra ajolota y te acompaña en la app. La conversación con inteligencia artificial es una idea que estamos explorando; no es una función de esta beta.",
    ),
  ],
] as const;
