export const site = {
  title: "24 días para ti",
  recipient: "Geraldine",
  year: 2026,
  timeZone: "America/Lima",
  intro: {
    eyebrow: "Un calendario de adviento para ti",
    quote: "Hay regalos que se abren una vez. Este se abre poquito a poco.",
    description:
      "Del 1 al 24 de diciembre, una pequeña sorpresa distinta cada día. Cartas, recuerdos, canciones y momentos que preparé pensando en ti.",
  },
  envelope: {
    label: "Para Geraldine",
    peek: "Para ti",
    hint: "Toca el sello para abrir tu carta",
    openedHint: "La carta está abierta",
  },
  letter: {
    eyebrow: "Una carta para ti",
    greeting: "Geraldine, mi niña hermosa",
    paragraphs: [
      "Hay regalos que se abren una sola vez. Esta vez quise que se abriera poquito a poco, un día a la vez.",
      "Desde hoy hasta el 24 encontrarás una pequeña sorpresa que he ido preparando: una carta, un recuerdo, una canción, un juego.",
      "Sé que no es mucho, pero te he preparado este detalle con muchísimo amor, guapa.",
      "Y quiero darte las gracias por convertirte en mi amor, mi querida niña, mi confidente, mi cómplice y sobre todo mi vida.",
      "Cada día se abrirá su propia puerta, y detrás habrá un pedacito de mí para ti.",
    ],
    closingLines: [
      "Con todo mi cariño,",
      "Con todo mi amor,",
      "Con todo mi ser,",
    ],
    signature: "De parte de tu querido anor, tu amado joshua",
    ps: "Pdst: Te amo guapaaaa, como me encantas preciosa muack.",
  },
  calendar: {
    eyebrow: "Diciembre 2026",
    title: "El calendario",
    quote: "Una puerta distinta cada día.",
    note: "Las sorpresas se irán abriendo una a una. Vuelve cada día por la tuya.",
    locked: (day: number) => `Este día se abrirá el ${day} de diciembre.`,
    pending: "Esta sorpresa todavía se está preparando.",
    todayLabel: "Hoy",
    openLabel: "Abrir",
    backToLetter: "Volver a la carta",
    backToCalendar: "Volver al calendario",
    dayLabel: "Día",
  },
  cta: {
    start: "Comenzar",
  },
} as const;
