import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PhotoCarousel } from "@/components/days/photo-carousel";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";

const intro =
  "Para este quinto día quiero hablarte de aquella vez que te hice una carta. JAJAJA. Siempre voy a recordar ese día con muchísima nostalgia. Creo que nunca me habías visto tan emocionado preparando un detalle. Quería que fuera perfecto, tanto que terminé haciendo como cinco cartas que al final descarté. Todavía conservo algunos de esos borradores porque recuerdo el cariño con el que los fui escribiendo.";

const carouselPhotos = [
  {
    src: "/dias/dia-5/foto-1.jpeg",
    alt: "Buscando el tutorial para hacer el sobrecito de la carta",
    caption: "Buscando el tutorial para el sobrecito.",
  },
  {
    src: "/dias/dia-5/foto-2.jpeg",
    alt: "El sobrecito rojo terminado",
    caption: "El sobrecito terminado.",
  },
  {
    src: "/dias/dia-5/foto-3.jpeg",
    alt: "El sobrecito junto a los borradores de la carta",
    caption: "El sobrecito junto a los borradores.",
  },
  {
    src: "/dias/dia-5/foto-4.jpeg",
    alt: "Parte frontal del borrador de la carta",
    caption: "Parte frontal del borrador.",
  },
  {
    src: "/dias/dia-5/foto-5.jpeg",
    alt: "Parte trasera del borrador de la carta",
    caption: "Parte trasera del borrador.",
  },
  {
    src: "/dias/dia-5/foto-6.jpeg",
    alt: "Resultado final de la carta y el sobrecito",
    caption: "El resultado final.",
  },
];

const sections = [
  {
    title: "La idea",
    paragraphs: [
      "Había pasado aproximadamente una semana desde que nos hicimos enamorados y seguíamos viéndonos. Fue entonces cuando por fin decidí darte un detalle. Pero no quería regalarte cualquier cosa, quería que fuera algo bonito, algo que realmente te gustara y que pudieras conservar.",
      "La verdad, quería regalarte flores, pero no me alcanzaba. Así que empecé a pensar qué podía hacer. Me dije: «Pucha, quiero ser creativo, quiero darle algo bonito». Y terminé decidiéndome por una carta acompañada de unos dulces. Quizás no era el regalo más costoso ni el más elaborado, pero tenía muchas ganas de hacerlo y quería que te gustara.",
    ],
  },
  {
    title: "Manos a la obra",
    paragraphs: [
      "La noche anterior fue todo un espectáculo. JAJAJAJA. Empecé a escribirla a la 1 de la mañana y terminé a las 6. ¡CINCO HORAS! Y eso después de haber pasado por un montón de borradores. Estaba demasiado concentrado en que cada palabra quedara bien. Incluso me puse a buscar un tutorial para hacer la carta porque, como sabes, mi letra no es precisamente bonita y quería que la presentación estuviera a la altura. Me demoré como una hora aprendiendo a hacerla, pero estaba bastante orgulloso del resultado.",
      "Y ¿sabes qué es lo que más recuerdo de todo eso? Que estaba realmente emocionado. No era una tarea que tenía que cumplir ni un detalle que hacía por compromiso. Me nacía hacerlo. Quería sentarme a pensar en ti, en qué podía escribirte y en cómo podía sorprenderte. Tenía tantas cosas que quería decirte que no sabía ni por dónde empezar.",
      "Todavía tengo las fotografías de cómo fui armando la carta y me da mucha ternura volver a verlas. Ahí está todo el proceso, desde los intentos que no me convencían hasta el resultado final. Y cada vez que las miro recuerdo lo feliz que estaba preparándola para ti.",
      "No sé si hasta el día de hoy conservas aquella carta, pero espero que sí. Porque, aunque quizás hoy cambiaría algunas palabras o encontraría otras formas de expresar lo que sentía, hay algo que no ha cambiado: sigo sintiendo muchísimo cariño por ti. Esa carta fue una de las primeras formas en las que pude plasmar todo lo que estaba sintiendo por la chica que tanto me gustaba.",
    ],
  },
  {
    title: "El día del regalo",
    paragraphs: [
      "Después de terminarla, me fui a dormir hasta tarde. JAJAJA. Luego quedamos para vernos en el parque de tu casa. Si mal no recuerdo, también te llevé chocolates y una gaseosa. Pasamos un rato conversando y llegó el momento de darte tu detalle.",
      "No te voy a mentir, estaba nerviosísimo. Me daba vergüenza entregártela, pero tenía tantas ganas de hacerlo que terminé venciendo esa timidez. Después de un rato, por fin te la di. Creo que te dije que la leyeras en tu casa, aunque ya no recuerdo muy bien si terminaste leyéndola ahí mismo o cuando entraste. JAJAJA. Lo que sí recuerdo es que me dijiste que te había encantado muchísimo.",
      "Y yo estaba aliviado, feliz y orgulloso de habértela entregado. Todo ese tiempo preparando la carta había valido la pena.",
    ],
  },
  {
    title: "Lo que recuerdo",
    paragraphs: [
      "Geral, cuando pienso en ese detalle, no recuerdo solamente las cinco cartas que hice, las horas que pasé escribiendo o el tutorial que tuve que buscar. Recuerdo lo mucho que me ilusionaba hacer algo bonito por ti. Quería que tuvieras algo que saliera de mí, algo en lo que pudiera dejarte un poquito de todo lo que sentía.",
      "Y hay algo que me gusta mucho de recordar ese día: después de tanto tiempo, sigo encontrando en ti esas mismas cosas que me encantaron desde el principio. Me sigue gustando esa chica de mirada hermosa que tanto me costaba dejar de mirar. Me sigue fascinando tu voz, esa que tantas veces me ha tranquilizado. Me encanta tu olor, sentirte cerquita y poder abrazarte. Estar contigo hace que por un momento me olvide de todos los problemas y que la vida se sienta un poquito menos pesada.",
      "Me divierto muchísimo contigo, disfruto nuestras conversaciones, nuestras tonterías y hasta esos momentos en los que simplemente estamos juntos sin hacer nada especial.",
      "Quizás aquella carta fue uno de mis primeros intentos de explicarte todo lo que significabas para mí. Y aunque no sé si logré expresar todo lo que quería, espero que con el tiempo hayas podido sentirlo en cada uno de los detalles que he tenido contigo.",
    ],
  },
];

const photoParagraph =
  "Todavía tengo las fotografías de cómo fui armando la carta y me da mucha ternura volver a verlas. Ahí está todo el proceso, desde los intentos que no me convencían hasta el resultado final. Y cada vez que las miro recuerdo lo feliz que estaba preparándola para ti.";

export function Day05() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">05</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Carta
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          La carta que preparé
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            con tanto cariño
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
                    <PhotoCarousel photos={carouselPhotos} />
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
          Me sigue gustando la misma chica a la que hace tanto tiempo quería
          sorprender con una carta. Y qué bonito que, después de todo este
          tiempo, esa chica siga siendo tú.
        </p>
        <p className="relative mt-5 text-balance font-script text-lg italic leading-snug text-espresso/65 sm:text-xl">
          Te quiero muchísimo, hermosa. Sigamos compartiendo muchos momentos
          bonitos, riéndonos de nuestras tonterías y queriéndonos como lo
          hacemos.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          La carta que preparé · Día 05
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
