import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PhotoFrame } from "@/components/days/photo-frame";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";

const intro =
  "Para este día quiero hablarte de aquel regalo que preparé para ti: tus florecitas, unos chocolates y ese labial que también quería darte. Quizás no fue el regalo más grande ni el más elaborado, pero tenía algo que para mí era mucho más importante: lo había preparado con mis propias manos y pensando en ti.";

const photoParagraph =
  "Recuerdo que nos encontramos en el segundo parque al que solemos ir. Y ahí estabas tú, un poquito nerviosa por entregarme algo. JAJAJA. Hasta me causa gracia recordar la forma en la que me lo diste, medio enojadita, como si te estuviera costando entregármelo. Pero cuando vi aquella cajita, con el ramito y el carrito, no tienes idea de lo que significó para mí.";

const sections = [
  {
    title: "El regalo que preparé",
    paragraphs: [
      "Recuerdo que por aquel entonces me encontraba en Talara y tenía muchas ganas de hacerte un detalle especial. Quería regalarte flores, así que empecé a pensar cómo podía hacerlo. Al final decidí comprar los materiales y, con la ayuda de mi hermana, nos pusimos manos a la obra para armar tu ramito. JAJAJA.",
      "No te voy a mentir, quería darte unas flores mucho más bonitas y en mayor cantidad, pero por algunas circunstancias no se pudo hacer como lo había imaginado. Aun así, no quería dejar pasar la oportunidad de prepararte algo. Para mí lo importante era que recibieras un detalle hecho por mí, algo en lo que había dedicado tiempo y cariño.",
      "Así que me pasé buena parte de la noche preparando las flores. También conseguí el labial con ayuda de mi tía y dejé listos unos chocolates para acompañar el regalo. Fue una desvelada, pero estaba bastante emocionado con el resultado. Tenía muchas ganas de verte y entregarte todo lo que había preparado.",
      "Recuerdo que ese día estaba recontra nervioso. Cuando por fin volví a verte, estabas tan hermosa como siempre. Fui al parque que está frente a tu casa, saliste y nos pusimos a conversar. Después de un ratito llegó el momento de darte la sorpresa. Recuerdo que te dije que quería entregarte algo y saqué la bolsita del regalo.",
      "JAJAJA, no sabes la vergüenza que me daba. Estaba nerviosísimo, pero al final pude vencer esa timidez y dártelo. Me hacía mucha ilusión que vieras lo que había preparado para ti. Y cuando me dijiste que te había gustado, me puse muy feliz. Sentí que todo el esfuerzo de aquella noche había valido la pena.",
    ],
  },
  {
    title: "La sorpresa de vuelta",
    paragraphs: [
      "Pero ¿sabes qué? Una semana después también me esperaba una sorpresa a mí.",
      "No te voy a mentir, no esperaba recibir nada. Sabía que probablemente me ibas a regalar algo, pero nunca he sido de tener muchas expectativas con los regalos. Son pocas las personas que suelen darme algún detalle y, mucho menos, algo preparado con tanto cariño. Así que ese día simplemente fui a verte, sin imaginarme lo que tenías preparado.",
      photoParagraph,
      "Creo que hasta se me escaparon unas lágrimas delante de ti. Y quizás parezca exagerado, pero, mi niña hermosa, no sabías cuánto estaba apreciando ese regalo en ese momento. Era la primera vez que recibía un detalle tuyo y, para mí, se convirtió en mi primer tesoro.",
      "Hasta el día de hoy lo conservo con muchísimo cariño. El ramo sigue guardado y el carrito siempre está a la vista. Cada vez que lo miro, me acuerdo de ti y de aquel día. Puede parecer un detalle pequeño, pero para mí significó muchísimo. No era simplemente un carrito o una cajita con flores; era algo que tú habías elegido para mí, algo que me estabas regalando porque pensaste en mí.",
      "Y creo que eso es lo que más valoro de los regalos: saber que alguien se tomó un momento para pensar en ti y quiso darte algo que pudieras conservar. Tú hiciste eso conmigo y créeme que nunca lo voy a olvidar.",
    ],
  },
  {
    title: "Mi primer tesoro",
    paragraphs: [
      "Geral, quizás aquel día ambos queríamos sorprendernos y demostrar nuestro cariño de distintas maneras, pero sin saberlo terminamos regalándonos recuerdos que hasta hoy seguimos conservando. Yo todavía tengo mis florecitas en la memoria y tu carrito sigue acompañándome desde donde lo tengo colocado.",
      "Gracias por ese primer regalo, amor mío. No sabes lo feliz que me hizo recibirlo y lo mucho que lo atesoro. Espero que nunca dudes de lo importante que fue para mí.",
      "Te quiero muchísimo, mi niña hermosa. Y sí, aquel carrito sigue siendo uno de mis tesoros más preciados.",
    ],
  },
];

export function Day08() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">08</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Detalle
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Unas flores
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            hechas con mucho cariño
          </span>
        </h1>
        <div className="mt-6">
          <Ornament />
        </div>
      </header>

      <div className="letter-paper mt-9 rounded-[24px] border border-gold/35 px-5 py-8 shadow-paper sm:px-10 sm:py-11">
        <p className="text-pretty text-[0.97rem] font-medium leading-[1.9] text-espresso/85 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[3.4rem] first-letter:leading-[0.72] first-letter:text-burgundy sm:text-[1.02rem]">
          {intro}
        </p>

        {sections.map((section) => (
          <section key={section.title} className="mt-9">
            <StorySectionLabel>{section.title}</StorySectionLabel>
            <div className="mt-5 space-y-5 text-pretty text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]">
              {section.paragraphs.map((paragraph) => (
                <Fragment key={paragraph}>
                  <p>{paragraph}</p>
                  {paragraph === photoParagraph ? (
                    <PhotoFrame
                      src="/dias/dia-8/ramo-carrito.jpeg"
                      alt="El ramo de flores con el carrito que me regalaste"
                      width={1200}
                      height={1600}
                      caption="Tu ramito con el carrito, mi primer tesoro."
                      wide
                      className="my-7"
                    />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-10 text-center shadow-soft sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <p className="relative mt-6 text-balance font-script text-[1.6rem] italic leading-snug text-burgundy sm:text-3xl">
          Hay regalos que se guardan en un cajón, y otros que se guardan para
          siempre. El tuyo vive conmigo desde aquel día.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Unas flores hechas con mucho cariño · Día 08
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
