import Link from "next/link";
import { BookOpen, ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PoemBook } from "@/components/days/poem-book";
import { poems } from "@/content/day-10-poems";
import { site } from "@/content/site";

const intro = [
  "Amor, tú sabes que me gusta demasiado la poesía, y que ya te he dedicado bastantes poemas. Muchos de ellos los encontré por ahí, me gustaron y, de alguna manera, terminaron haciéndome acordar de ti.",
  "Es curioso, porque a veces basta una palabra, una frase o unos cuantos versos para que inevitablemente termine pensando en ti. Cada uno me hace recordarte de una manera bonita y, de alguna forma, me ayuda a expresar todo aquello que siento y que a veces no encuentro cómo decirte: mi amor, cuánto te amo, cuánto te extraño y todo lo que significas para mí.",
  "Por eso, hoy quiero mostrarte algunos poemas que son muy especiales para mí. Los fui escogiendo porque cada uno me recuerda a ti, a lo que vivimos, a lo que siento por ti y también a todas esas cosas bonitas que me gustaría seguir compartiendo contigo.",
  "Así que, guapa, hoy quiero que leas estos poemas. Son para ti, porque inevitablemente, entre tantas palabras, siempre termino encontrándote.",
];

export function Day10() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">10</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Poemas
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Entre versos
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            tú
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

      <div className="mt-10">
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <p className="flex items-center gap-2 text-[0.5rem] uppercase tracking-[0.3em] text-forest/55">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            El libro
          </p>
          <p className="text-[0.5rem] uppercase tracking-[0.24em] text-forest/40">
            {poems.length} poemas
          </p>
        </div>

        <PoemBook poems={poems} />
      </div>

      <footer className="mt-10 flex flex-col items-center gap-5 text-center">
        <Ornament />
        <p className="text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Entre versos, tú · Día 10
        </p>
        <p className="font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <Link
          href="/calendario"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-burgundy/15 bg-cream/70 px-5 py-3 text-[0.58rem] font-bold uppercase tracking-[0.24em] text-burgundy transition hover:border-burgundy/30 hover:bg-cream"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {site.calendar.backToCalendar}
        </Link>
      </footer>
    </article>
  );
}
