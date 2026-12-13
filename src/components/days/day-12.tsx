import Link from "next/link";
import { ChevronLeft, Clock } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { site } from "@/content/site";

const paragraphs = [
  "A ver, amada mía, hoy quiero dejarte unas palabras que me gustaría que pudiéramos volver a leer en algún momento del futuro.",
  "Quiero que sepas algo, Geral, y que lo tengas muy presente: te amo. Te quiero muchísimo, y eso es lo que siento por ti hoy. No necesito esperar a que llegue un día especial para tener la certeza de lo que siento, porque incluso en los días más sencillos encuentro razones para seguir queriéndote.",
  "Sé que, como cualquier pareja, tenemos muchas cosas por aprender, que poco a poco vamos conociéndonos mejor y descubriendo cómo hacer que esto funcione. Pero sabes, amor, hay algo que no quiero que olvides: yo no estoy aquí buscando una relación perfecta, estoy aquí porque quiero compartir mi vida contigo, aprender a tu lado y construir algo bonito entre los dos.",
  "A veces puedo tener mis dudas, mis momentos de incertidumbre o esos días en los que pienso demasiado las cosas, pero no quiero que confundas eso con lo que siento por ti. Porque hoy, teniendo tantas posibilidades y tantos caminos por recorrer, yo te elijo a ti.",
  "Quiero seguir conociéndote, cuidándote, respetándote, mimándote y aprendiendo a quererte cada vez mejor. Quiero que podamos ser nosotros mismos, que nos sintamos queridos, que podamos hablar de cualquier cosa y que nunca nos falten las ganas de seguir construyendo algo juntos.",
  "No sé qué nos tendrá preparado el futuro, ni puedo prometerte cómo serán todos nuestros días. Pero sí puedo hablarte de mi presente, y en mi presente estás tú. Quiero caminar a tu lado mientras ambos sigamos eligiendo hacerlo, quiero esforzarme por nosotros y darte un amor del que podamos sentirnos orgullosos.",
  "Así que, si algún día volvemos a leer estas palabras, quiero que recordemos algo: hubo un día en el que escribí esto, pensando en ti, con todo el cariño que puedo tenerte, y con unas ganas enormes de seguir compartiendo mi vida contigo.",
];

export function Day12() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">12</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Cápsula
          </span>
        </div>
        <p className="mt-5 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Cápsula
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            del tiempo
          </span>
        </h1>
        <div className="mt-5">
          <Ornament />
        </div>
      </header>

      <div className="relative mt-9">
        <div className="absolute -top-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-gold/45 bg-cream px-4 py-1.5 text-[0.46rem] font-bold uppercase tracking-[0.22em] text-burgundy/75 shadow-soft">
          <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
          Cápsula del tiempo
        </div>

        <div className="letter-paper rounded-[24px] border border-gold/35 px-5 pb-8 pt-10 shadow-paper sm:px-10 sm:pb-10 sm:pt-12">
          {paragraphs.map((paragraph, index) => (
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
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/45 bg-burgundy px-6 py-10 text-center shadow-paper sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(120% 90% at 50% 0%, rgba(213, 174, 114, 0.22), transparent 55%)",
          }}
        />

        <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
          <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <div className="relative mt-5 flex justify-center">
          <Ornament />
        </div>

        <p className="relative mt-6 text-balance font-script text-[1.7rem] italic leading-snug text-cream/90 sm:text-3xl">
          Te amo, Geral. Te quiero, mi niña hermosa.
        </p>
        <p className="relative mt-4 text-balance font-script text-[2rem] italic leading-tight text-gold-soft sm:text-4xl">
          Y, por encima de todas las cosas, hoy te elijo.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-cream/55">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-cream/45">
          Cápsula del tiempo · Día 12
        </p>
        <div className="relative mt-7 flex justify-center">
          <Link
            href="/calendario"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-5 py-3 text-[0.58rem] font-bold uppercase tracking-[0.24em] text-cream transition hover:border-cream/35 hover:bg-cream/15"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {site.calendar.backToCalendar}
          </Link>
        </div>
      </section>
    </article>
  );
}
