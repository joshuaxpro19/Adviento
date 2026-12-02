import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PhotoFrame } from "@/components/days/photo-frame";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";

const intro =
  "Para el segundo día quiero hablarte de nuestra segunda cita: ¡LA PELÍCULA!";

const sections = [
  {
    title: "La invitación",
    paragraphs: [
      "Antes de conocernos, recuerdo perfectamente que me habías contado que no ibas mucho al cine, pero que te gustaban bastante las películas y las series. Y entonces se me ocurrió la maravillosa idea de invitarte a ver una película. Jajajaja.",
      "Fuimos a ver Spider-Man: Brand New Day. Nunca voy a olvidar que fue la segunda vez que nos vimos en persona. Siempre pensé: «Tmr, ¿por qué justo la conocí cuando había terminado el ciclo?». En ese momento tenía algo de dinero guardado y quería aprovecharlo para poder verte las veces que quisiera, porque, siendo sincero, yo quería verte bastante.",
      "Quería que la pasaras increíble. Compré las entradas, la canchita y hasta me fui por el 3D. JAJAJA. No sé si lo notaste, pero ese día el dinero era lo que menos me preocupaba. Quería que disfrutaras, que estuvieras cómoda y que tuvieras un bonito recuerdo de nuestra salida. Me hacía mucha ilusión poder invitarte y compartir esas cosas contigo.",
    ],
  },
  {
    title: "El encuentro",
    paragraphs: [
      "Recuerdo que estaba demasiado nervioso esperándote en el Real Plaza. Y cuando por fin te vi... Dios mío, Geral, mi amor, estabas hermosísima. Creo que nunca te lo dije porque me daba mucha vergüenza, pero habías ido con un conjunto blanco, y de verdad me intimidaste. JAJAJA. DIOOOOS, POR QUÉ ERES TAN GUAPAAAA!!!!",
      "Te dije que fuéramos para adentro y, como todavía no teníamos tanta confianza, no teníamos ni perra idea de qué conversar. Fuimos a comprar nuestra canchita, nos dieron los lentes y entramos a ver la película.",
    ],
  },
  {
    title: "La película",
    paragraphs: [
      "Y qué buena película, por cierto. Creo que ambos la pasamos recontra bien. Fue divertida y también tuvo sus momentos sentimentales. Yo me dejé llevar bastante, la verdad. No quería que me vieras lagrimear, pero es que me gusta mucho Spider-Man y hubo escenas que simplemente me llegaron. Jasjasjas.",
      "Pero, ¿sabes qué es lo que más recuerdo de aquella película? Que me atreví a dar mi primer pasito contigo.",
    ],
  },
  {
    title: "Tu mano",
    paragraphs: [
      "Aunque no lo creas, para mí fue todo un acontecimiento darte la mano. JAJAJA. Nunca voy a olvidar esa primera sensación cuando entrelazamos nuestros dedos. Empecé a acariciarte la mano y tú nunca me soltaste. Y yo, con toda mi creatividad, te solté la excusa más tonta del mundo: «¿Me das la mano? Es que no tolero estas escenas, me ponen triste». jajaja.",
      "Amor, qué feliz me hizo que no me soltaras. Quizás para ti solo fue tomarnos de la mano durante una película, pero para mí significó muchísimo. Era la primera vez que me atrevía a tener ese tipo de acercamiento contigo, y sentir que tú también querías hacerlo me hizo sentir muy querido. Me quedé con esa sensación tan bonita mientras seguíamos viendo la película.",
    ],
  },
  {
    title: "Después",
    paragraphs: [
      "Terminamos de ver tremendo peliculón y, sinceramente, no sabía muy bien qué hacer después. Literalmente fui el: «No esperaba llegar tan lejos». jajaja. Pero al final me dijiste que fuéramos a sentarnos y nos quedamos conversando de todo un poco.",
      "Te abracé, te escuché y disfruté muchísimo ese momento. Y mientras más te conocía, más me gustabas. Tu voz, Geral... tu voz siempre me ha vuelto loco. Tu sonrisa, tus ojitos marrones tan hermosos, tu cabello, tu carita... no sé cómo explicarlo, pero había algo en ti que me hacía querer seguir conociéndote cada vez más.",
      "Creo que fue en ese momento cuando empecé a darme cuenta de que ya no se trataba solamente de que me parecieras una chica bonita o de que me gustara conversar contigo. Estaba empezando a sentir algo mucho más bonito. Me estaba enamorando de ti, de a poquitos, con cada conversación, cada abrazo y cada pequeño momento que compartíamos.",
    ],
  },
  {
    title: "Esa noche",
    paragraphs: [
      "Luego te fui a embarcar, me fui a mi casa, apenas encontré bus, y estaba muy contento todo el camino, que hasta te subí en mis estados, ese día me fui a dormir muy feliz. Recuerdo que esa noche sentí algo que no había sentido antes: que realmente tenía una oportunidad contigo. Que quizás esto podía ir en serio y que no era solamente una ilusión mía.",
    ],
  },
  {
    title: "Si pudiera volver",
    paragraphs: [
      "Y pensar que todo empezó con una invitación al cine, una canchita, unos lentes 3D y una excusa bastante tonta para tomarte de la mano. JAJAJA.",
      "Si pudiera volver a ese día, volvería a comprarte tus entradas, volvería a elegir el 3D, volvería a sentarme a tu lado y, por supuesto, volvería a buscar tu mano.",
      "Porque no sabes lo bonito que fue descubrir que también podía gustarte y que, poquito a poquito, me estabas dejando acercarme a ti.",
    ],
  },
];

export function Day02() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">02</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Cine
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,4rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Nuestra segunda cita
          <span className="mt-2 block font-script text-[clamp(1.6rem,6.5vw,3rem)] font-normal italic leading-[0.98] text-burgundy">
            Una película y mi primera oportunidad de tomarte la mano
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
          <div key={section.title}>
            <section className="mt-9">
              <StorySectionLabel>{section.title}</StorySectionLabel>
              <div className="mt-5 space-y-5 text-pretty text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {section.title === "Tu mano" ? (
              <PhotoFrame
                src="/dias/dia-2/foto-del-cine.jpeg"
                alt="Recuerdo de nuestra segunda cita en el cine"
                width={874}
                height={1268}
                caption="La primera vez que no me soltaste."
                className="my-8 sm:-rotate-1"
              />
            ) : null}
          </div>
        ))}
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-10 text-center shadow-soft sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <p className="relative mt-6 text-balance font-script text-[2rem] italic leading-tight text-burgundy sm:text-4xl">
          Te amo mucho, mi niña.
        </p>
        <p className="relative mt-6 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Nuestra segunda cita · Día 02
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
