import Link from "next/link";
import { ChevronLeft, Heart } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { ReasonCard } from "@/components/days/reason-card";
import { site } from "@/content/site";

const intro = [
  "Ay, mi niña hermosa, tantas cosas que me encantan de ti, tantas cosas que me fascinan y que me vuelven loco. Hay detalles que quizás ni tú misma notas, pero que yo he aprendido a apreciar y que me parecen preciosos. Amor, no te miento cuando te digo que me fascinas en más de un sentido.",
  "Y hoy quiero recordarte 10 cosas que me gustan de ti, por si algún día las olvidas, bb.",
];

const reasons = [
  {
    number: 10,
    title: "Que te gusten las series y películas",
    paragraphs: [
      "Por más curioso que parezca, me encanta lo mucho que te gustan las series y películas. Me alucina el catálogo que has visto y que siempre estés dispuesta a descubrir alguna nueva. Me gusta poder compartir ese gusto contigo, porque sabes que yo también soy así. Es bonito encontrar a alguien con quien puedes pasar horas viendo algo y disfrutándolo tanto como tú.",
    ],
  },
  {
    number: 9,
    title: "Lo responsable que eres",
    paragraphs: [
      "Me encanta lo responsable que eres, aunque no te voy a mentir, guapa, que más de una vez esa misma responsabilidad me ha dado algún que otro dolor de cabeza al lidiar contigo, jasjajs. Pero hablando en serio, admiro mucho esa parte de ti. Me gusta que te tomes las cosas en serio y que tengas ese compromiso con lo que haces.",
    ],
  },
  {
    number: 8,
    title: "Tu elocuencia y tus ocurrencias",
    paragraphs: [
      "Eres increíble, mi niña. No sé cómo explicarlo, pero tienes una facilidad para terminar metida en situaciones que parecen sacadas de una película. Incluso sin querer queriendo, te pasan unas cosas que solamente podrían pasarte a ti. Y más de una vez me has hecho reír muchísimo contándome tus aventuras. A veces me dan ganas de abrazarte y protegerte de todas esas cosas que te suceden, jasjajs.",
    ],
  },
  {
    number: 7,
    title: "La manera en que te ríes",
    paragraphs: [
      "Me encanta escucharte reír. Más de una vez me he quedado contemplándote mientras lo haces y, en esos pequeños momentos, me pregunto quién de los dos es más feliz. Me gusta cuando te ríes de verdad, cuando te olvidas de todo por un ratito y simplemente disfrutas. No sé si te das cuenta, pero verte así también me hace feliz.",
    ],
  },
  {
    number: 6,
    title: "Que podamos divertirnos juntos",
    paragraphs: [
      "Y sí, aunque suene un poquito extraño, me gusta que podamos compartir esos momentos en los que salimos a tomar algo. Hemos tenido situaciones muy divertidas, nos hemos reído muchísimo y hay veces en las que siento que somos tan parecidos que terminamos haciendo las mismas tonterías. Me gusta saber que puedo compartir esos momentos contigo, sin sentirme juzgado y siendo simplemente nosotros mismos.",
    ],
  },
  {
    number: 5,
    title: "Tu encantadora voz",
    paragraphs: [
      "Ay, tu voz, guapa. No sabes cuánto me encanta escucharte. Tiene algo que me hipnotiza, que consigue captar toda mi atención y que, de alguna manera, me transmite una tranquilidad increíble. Podría escucharte hablar durante muchísimo tiempo, incluso cuando me cuentas las cosas más simples de tu día. Porque no siempre importa lo que me cuentas, a veces simplemente me gusta escucharte a ti.",
    ],
  },
  {
    number: 4,
    title: "Tus hermosos ojos marrones",
    paragraphs: [
      "Esos ojitos tuyos, mi amor. No sé qué tienen, pero me encanta perderme en ellos. Me gusta mirarte cuando hablamos, cuando me cuentas algo con emoción y cuando nuestras miradas se encuentran por un ratito. Hay algo en tus ojos que me cuesta explicar, una mezcla de ternura y belleza que me deja completamente embobado. Y créeme, podría pasarme muchísimo tiempo mirándolos sin aburrirme.",
    ],
  },
  {
    number: 3,
    title: "Lo hermosa que eres",
    paragraphs: [
      "Y sí, mi niña, eres increíblemente hermosa. No te lo digo solamente porque seas mi enamorada o porque esté enamorado de ti. Es que de verdad me fascinas. Me encanta contemplarte, observar tus facciones y encontrar bonita hasta la manera en que te ves cuando no estás intentando arreglarte para nadie. Quizás tú no siempre consigues verte como yo te veo, pero ojalá pudieras mirarte por un momento a través de mis ojos. Entenderías por qué me pareces tan preciosa.",
    ],
  },
  {
    number: 2,
    title: "El amor que me das",
    paragraphs: [
      "Esto no lo pongo en duda, amor. Sé que me quieres, y hay muchas maneras en las que me lo has demostrado. Me gusta sentir tu cariño, saber que también piensas en mí y reconocer esos pequeños gestos con los que me haces sentir amado. Quiero que sepas que yo también te amo, que quiero cuidarte, respetarte y demostrarte cada día lo importante que eres para mí. Quiero que sigamos construyendo un amor bonito, uno en el que ambos podamos sentirnos queridos y seguros.",
    ],
  },
  {
    number: 1,
    title: "Que seas tú misma",
    featured: true,
    paragraphs: [
      "Y llegamos a lo que más me encanta de ti, preciosa: tú.",
      "Así, tal y como eres. Con tus virtudes, tus defectos, tus ocurrencias, tus enojos, tus alegrías y todas esas pequeñas cosas que te hacen ser quien eres. No necesito que seas perfecta, tampoco quiero que dejes de ser tú para encajar en lo que alguien espera. Me gustas porque eres única, porque eres tú y porque, entre tantas personas que existen en este mundo, tuve la suerte de enamorarme precisamente de ti.",
    ],
  },
];

const closing =
  "Nunca lo olvides, mi niña. Si algún día dudas de lo bonita, especial o maravillosa que eres, existe alguien en este mundo que se pone nervioso cada vez que te mira a los ojos, que se queda embobado contemplándote y que encuentra en ti una belleza que le resulta imposible dejar de admirar.";

export function Day11() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">11</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Detalles
          </span>
        </div>
        <p className="mt-5 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,7.5vw,3.8rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Las pequeñas cosas
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            que amo de ti
          </span>
        </h1>
        <div className="mt-5">
          <Ornament />
        </div>
      </header>

      <div className="letter-paper mt-8 rounded-[24px] border border-gold/35 px-5 py-7 shadow-paper sm:px-10 sm:py-9">
        {intro.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === 0
                ? "text-pretty text-[0.96rem] font-medium leading-[1.85] text-espresso/85 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.72] first-letter:text-burgundy sm:text-[1.02rem]"
                : "mt-4 text-pretty text-[0.96rem] leading-[1.85] text-espresso/80 sm:text-[1.02rem]"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="flex items-center gap-2 text-[0.5rem] uppercase tracking-[0.3em] text-forest/55">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            10 cosas
          </p>
          <p className="text-[0.5rem] uppercase tracking-[0.24em] text-forest/40">
            De 10 a 1
          </p>
        </div>

        <div className="space-y-3.5">
          {reasons.map((reason) => (
            <ReasonCard
              key={reason.number}
              number={reason.number}
              title={reason.title}
              paragraphs={reason.paragraphs}
              featured={reason.featured}
            />
          ))}
        </div>
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-9 text-center shadow-soft sm:px-10 sm:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <p className="relative mt-6 text-pretty text-[0.95rem] leading-[1.85] text-espresso/75 sm:text-base">
          {closing}
        </p>
        <p className="relative mt-6 text-balance font-script text-[1.9rem] italic leading-snug text-burgundy sm:text-4xl">
          Y ese alguien, bb, soy yo.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Las pequeñas cosas que amo de ti · Día 11
        </p>
        <div className="relative mt-7 flex justify-center">
          <Link
            href="/calendario"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-burgundy/15 bg-cream/70 px-5 py-3 text-[0.58rem] font-bold uppercase tracking-[0.24em] text-burgundy transition hover:border-burgundy/30 hover:bg-cream"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {site.calendar.backToCalendar}
          </Link>
        </div>
      </section>
    </article>
  );
}
