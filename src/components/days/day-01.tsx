import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";

const intro =
  "Empezaremos por el mejor día de mi vida: el 22 de agosto, porque fue el día en que te conocí.";

const sections = [
  {
    title: "El comienzo",
    paragraphs: [
      "Jajaja, ninguno de los dos tenía expectativas de nada. Recuerdo perfectamente lo emocionado que estaba. Fui con mis amigos a contarles que una chica muy bonita me había escrito por una app de citas. Fue encantador hablar contigo. Nos reímos, nos conocimos y yo estaba tan nervioso en esos momentos que pensaba: «Tmr, ¿qué le escribo? No vaya a espantarla». Luego veía cómo me dabas cuerda y eso era lo que más me encantaba. Sentía que había interés y pensaba: «Pucha, me saqué la lotería».",
      "Estaba tan feliz que ni siquiera podía creer que me estuvieras haciendo caso. Así que, claro, aproveché mi oportunidad e hice mi gran sacrificio: ¡levantarme temprano! Jajajaja. Ahora ya sabes cómo soy con el sueño. Hice lo que fuera para poder darte los buenos días y compartir contigo las mañanas. Y entre conversación y conversación, entre risas y risas, me estabas gustando cada vez más.",
      "Creo que de verdad nadie esperaba que aceptaras salir conmigo ese sábado. Te hice la propuesta a último momento y para mi sorpresa me dijiste que sí. Te habían dado permiso hasta las 12 y yo dije: «Chmr, ni modo, con tal de verte».",
    ],
  },
  {
    title: "El sábado",
    paragraphs: [
      "Llegó ese día y no te voy a mentir, amor, estaba muy nervioso. Fui al piso 7 y me quedé esperándote, acostado en el césped, justo donde tenías tu clase. Luego me escribiste: «Ya salí, ando en el 1», y mi cara fue como de xD. Ahora tenía que bajar. Bajé las escaleras y, con cada escalón, me sentía más nervioso.",
      "Cuando por fin llegué abajo, nunca voy a olvidar mi primera impresión, porque fuiste lo primero que vi. Estabas con tu ropa de exposición y te vi y pensé: «Naaaaah, ella no puede ser». Luego te escribí para encontrarte y me di cuenta de que sí, efectivamente, eras esa chica hermosa que estaba esperándome parada.",
      "Me puse tan nervioso que de verdad no sabía qué decirte. Improvisé como pude. Me da risa recordar cómo éramos al principio. Creo que a los dos nos palteaba conversar. Hasta me daba tanta pena que pensaras que era un confianzudo si intentaba sentarme cerca de ti. JAJAJA.",
      "Amor mío, yo quedé flechado desde el primer momento en que te vi, pero no me creía tanta suerte. Pensaba: «Nah, esta chica después de hoy me va a dejar de hablar». Así que intenté hacer lo mejor que pude para que no te arrepintieras de haber aceptado salir conmigo.",
    ],
  },
  {
    title: "Esa noche",
    paragraphs: [
      "Conversamos, comimos y por fin logré llevarte a sentarte. Jasjasjas (sorry, bb, aaaaaah no sabía que querías sentarte, guapa). Me divertí muchísimo conociéndote. Luego fuimos a la discoteca y, aunque no te lo dije, no quería tomar porque temía que te llevaras una mala impresión de mí. Lamentablemente no bailamos mucho, pero me divertí un montón contigo.",
      "Te tuve hasta las 12 y, cuando te embarqué, mi pensamiento fue: «Fue divertido mientras duró, definitivamente no volverá a hablarme».",
      "Después me fui a ver a mis amigos, saltando y bailando entre nosotros (no atraen ni una mosca xDxDxD). Y de pronto noté que me habías escrito de forma sarcástica: «Gracias por preguntar si llegué bien».",
      "Dios mío, nunca voy a olvidar mi sorpresa al darme cuenta de que querías seguir hablando conmigo. Me emocioné tanto que me quedé contigo hasta que te fuiste a dormir.",
      "Y ahí, desde esa noche, empezó nuestra historia.",
    ],
  },
  {
    title: "Nuestra historia",
    paragraphs: [
      "Una historia que ha tenido sus altibajos, sus caídas y momentos difíciles. Hemos cometido errores, sí, pero, sobre todo, nunca hemos dejado de querernos. Hemos tenido que aprender muchas cosas, entendernos mejor y reconocer en qué podemos mejorar.",
      "Y aquí seguimos, amor. Aprendiendo a ser mejores el uno para el otro, porque nos queremos y nos amamos.",
    ],
  },
  {
    title: "Si pudiera volver",
    paragraphs: [
      "Si pudiera volver a ese 22 de agosto, volvería a hacer exactamente lo mismo. Volvería a emocionarme cuando me escribiste, volvería a levantarme temprano por ti, volvería a bajar esas escaleras con los nervios a mil y volvería a sentarme contigo sin saber muy bien qué decir.",
      "Porque, sin saberlo, ese día estaba conociendo a una persona que terminaría siendo tan importante para mí.",
    ],
  },
];

export function Day01() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">22</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Ago
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,8.5vw,4.2rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          El mejor día
          <span className="mt-1 block font-script text-[clamp(2.5rem,9vw,4.6rem)] font-normal italic leading-[0.9] text-burgundy">
            de mi vida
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
                <p key={paragraph}>{paragraph}</p>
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
        <p className="relative mt-6 text-balance font-script text-[2rem] italic leading-tight text-burgundy sm:text-4xl">
          Y qué bonito que hayas sido tú.
        </p>
        <p className="relative mt-6 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          22 de agosto · Día 01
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
