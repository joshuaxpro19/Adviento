import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { SongCard } from "@/components/days/song-card";
import { site } from "@/content/site";

const intro = [
  "Hoy no quiero escribirte otra carta larguísima. JAJAJA. Esta vez quiero compartir contigo tres canciones que en algún momento te dediqué y que tienen un lugarcito especial entre nuestros recuerdos.",
  "Sabes que me gusta dedicarte canciones. A veces encuentro una que me recuerda a ti, otras veces escucho una letra y siento que describe algo que quisiera decirte. Y aunque quizás no siempre sepa explicarte por qué elegí cada una, quería reunirlas aquí para que puedas escucharlas nuevamente.",
];

const songs = [
  {
    number: "01",
    title: "Morena mía",
    artist: "Miguel Bosé",
    src: "/dias/dia-7/morena-mia.mp4",
    orientation: "portrait" as const,
    description:
      "JAJAJA, empezamos con esta. No sé si te acuerdas de cuando te la dediqué, pero es que tiene ese aire tan coqueto que me hacía pensar en ti. Me gustaba escucharla y tenerte en mente, porque para qué voy a mentirte, me encantaba esa mujer que tenía como enamorada. Y sí, mi morena, esta canción tenía destinataria y eras tú.",
  },
  {
    number: "02",
    title: "Sirena",
    artist: "Sin Bandera",
    src: "/dias/dia-7/sirena-sin-bandera.mp4",
    orientation: "portrait" as const,
    description:
      "Esta tiene un lugarcito especial porque me recuerda a cuando recién empezábamos a conocernos. A esa etapa en la que todavía estaba descubriendo cómo eras, en la que cada conversación me daba más ganas de seguir conociéndote y en la que me emocionaba cualquier oportunidad de verte. Creo que por eso quería dedicártela: porque en ese momento me tenías bastante ilusionado y cada vez me gustabas más.",
  },
  {
    number: "03",
    title: "Remember the Time",
    artist: "Michael Jackson",
    src: "/dias/dia-7/remember-the-time.mp4",
    orientation: "landscape" as const,
    description:
      "Esta la quiero dejar aquí porque me gusta mucho esa sensación de recordar algo bonito y volver a sentir un poquito de lo que viviste en ese momento. Y ahora que pienso en nosotros, hay tantas cosas que me gustaría volver a vivir, aunque sea por un ratito: nuestras primeras salidas, las primeras veces que nos tomamos de la mano, nuestras tonterías y todos esos momentos que hemos ido guardando. No cambiaría lo que hemos vivido, pero sí me encantaría poder visitar algunos de esos recuerdos de vez en cuando.",
  },
];

export function Day07() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">07</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Música
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Tres canciones
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            que me recuerdan a ti
          </span>
        </h1>
        <div className="mt-6">
          <Ornament />
        </div>
      </header>

      <div className="letter-paper mt-9 rounded-[24px] border border-gold/35 px-5 py-8 shadow-paper sm:px-10 sm:py-11">
        {intro.map((paragraph, index) => (
          <p
            key={paragraph}
            className={
              index === 0
                ? "text-pretty text-[0.97rem] font-medium leading-[1.9] text-espresso/85 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.72] first-letter:text-burgundy sm:text-[1.02rem]"
                : "mt-5 text-pretty text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>

      {songs.map((song) => (
        <SongCard key={song.number} {...song} />
      ))}

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-10 text-center shadow-soft sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <div className="relative mt-6 space-y-4 text-pretty text-[0.95rem] leading-[1.8] text-espresso/75 sm:text-base">
          <p>
            Quizás para alguien más sean solamente tres canciones, pero para mí
            son pequeños recuerdos de diferentes momentos y sentimientos que he
            compartido contigo.
          </p>
          <p>
            Así que ponte cómoda, mi niña, y disfrútalas. Puedes escucharlas
            todas las veces que quieras. Y si alguna vez vuelves a
            encontrártelas por ahí, espero que te acuerdes un poquito de mí.
            JAJAJA.
          </p>
          <p>
            Porque si algo tengo claro es que todavía tengo muchísimas canciones
            por dedicarte.
          </p>
        </div>
        <p className="relative mt-6 text-balance font-script text-[2rem] italic leading-tight text-burgundy sm:text-4xl">
          Te quiero mucho, mi hermosa.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Tres canciones · Día 07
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
