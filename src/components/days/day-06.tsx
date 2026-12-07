import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { MediaCarousel } from "@/components/days/media-carousel";
import { StorySectionLabel } from "@/components/days/story-parts";
import { day06Media } from "@/content/day-06-media";
import { site } from "@/content/site";

const intro = [
  "Perdóname, guapa. Ayer no estaba muy inspirado, me disculpo por eso. JAJAJA. En fin, continuemos, mi niña hermosa.",
  "Para este día no habrá una carta como tal, sino una recopilación de algunas fotografías que tenemos en nuestro fondo de pantalla. JAJAJA. ¿Te acuerdas de cuando estuvimos jugando ese día? Bueno, como ya sabrás, me encanta tomar fotografías y, sobre todo, me fascina tomarte fotos a ti, mi musa.",
];

const sections = [
  {
    title: "Bloopers y recuerdos",
    paragraphs: [
      "Sé que hay varias que quedaron preciosas y que incluso son perfectas para subir a nuestros estados, pero ¿sabes algo? Para mí, algunas de las fotografías más bonitas son precisamente las que salieron mal. Esas en las que salimos haciendo cualquier tontería, en las que no estábamos preparados o en las que simplemente no salió como esperábamos.",
      "Y es que esas fotos tienen algo especial. Son momentos que no necesitamos mostrarle a nadie, que no tenemos que publicar ni explicar. Son recuerdos nuestros, de esos que podemos mirar, reírnos y recordar sin ninguna vergüenza. Algo que compartimos tú y yo, y que tiene un significado que solamente nosotros conocemos.",
      "Por eso quiero enseñarte tanto las fotos que salieron bonitas como las que salieron fatal. Tómatelo como una recopilación de bloopers. JAJAJAJA. Pero créeme que me encantan. Entre cada risa, cada foto mal tomada y cada tontería que hicimos, encuentro muchísimo cariño y nostalgia. Porque, al final, estaba compartiendo mi tiempo con la persona que más amo en este mundo.",
    ],
  },
  {
    title: "Lo que significan",
    paragraphs: [
      "Recuerda algo, bb: para mí los regalos tienen un significado muy grande. Son una forma de conservar algo que vivimos, una pequeña evidencia de que hubo un momento, una experiencia y muchísimo cariño detrás. Y eso es lo que siento cuando miro las fotografías, cuando encuentro algún detalle tuyo o cuando vuelvo a ver algo que compartimos.",
      "Cada recuerdo que tengo contigo lo aprecio con toda mi alma. Quizás para otras personas sean simples fotografías, pero para mí significan muchísimo. Gracias por regalarme momentos tan bonitos, por prestarte a mis ocurrencias y por dejarme guardar tantos recuerdos a tu lado.",
    ],
  },
];

export function Day06() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">06</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Fotos
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Mis fotografías favoritas
          <span className="mt-2 block font-script text-[clamp(1.9rem,7.5vw,3.4rem)] font-normal italic leading-[0.95] text-burgundy">
            son las que nadie más ve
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

        {sections.map((section) => (
          <div key={section.title}>
            <section className="mt-9">
              <StorySectionLabel>{section.title}</StorySectionLabel>
              <div className="mt-5 space-y-5 text-pretty text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {section.title === "Bloopers y recuerdos" ? (
              <MediaCarousel items={day06Media} title="Nuestros recuerdos" />
            ) : null}
          </div>
        ))}

        <section className="mt-9">
          <StorySectionLabel>Para ti</StorySectionLabel>
          <p className="mt-5 text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]">
            Y ahora sí, guapa:
          </p>
          <div className="my-6 text-center font-script text-[1.9rem] italic leading-[1.35] text-burgundy sm:text-4xl">
            <p>Bella.</p>
            <p>Linda.</p>
            <p>Preciosa.</p>
            <p>Mi niña hermosa.</p>
          </div>
        </section>
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-10 text-center shadow-soft sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <p className="relative mt-6 text-balance font-script text-[1.6rem] italic leading-snug text-burgundy sm:text-3xl">
          Disfruta de estas fotitos y de algunos de mis recuerdos más preciados.
          Y no te burles demasiado de cómo salimos en algunas, ¿ya? JAJAJAJA.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Nuestros recuerdos · Día 06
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
