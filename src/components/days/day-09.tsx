import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";

const intro =
  "Hoy leerás algo diferente. No te voy a hablar del pasado ni de alguna anécdota que hayamos vivido. Hoy quiero hablarte del presente, de lo que siento por ti ahora mismo. Y quiero recalcarlo porque, si algún día llegas a dudarlo, quiero que puedas volver a estas palabras y recordarlo.";

const salutation =
  "Guapa, bella, linda, hermosa mujer que tengo el placer de llamar mi enamorada, mi gran amiga, mi niña preciosa, vida mía.";

const sections = [
  {
    title: "Hoy",
    paragraphs: [
      "Hoy quiero que sepas de verdad cuánto te amo. No hay día en el que haya dejado de hacerlo. Te pienso todos los días y eres de las primeras personas que se me vienen a la cabeza al despertar cada mañana.",
      "Ayer miércoles fui a verte. Sabía que probablemente tendría muy poquito tiempo contigo y, aun así, quería ir. Porque yo quiero verte, quiero buscarte, quiero esperarte. Mientras esté en mis manos hacer algo para encontrarnos, créeme que se me ocurrirá alguna manera. Y mientras tú también me lo permitas, siempre voy a encontrar la forma de acercarme a ti.",
    ],
  },
  {
    title: "Te extraño",
    paragraphs: [
      "No te voy a mentir, el día anterior al miércoles me encontraba algo deprimido. Creo que toda esta situación me está afectando más de lo que imaginaba. JAJAJA, ya llevamos cinco meses, amor, y de alguna manera he terminado acostumbrándome a tenerte presente en mi día a día. El problema es que ahora que terminé la universidad, nuestras rutinas han cambiado bastante y eso nos ha alejado muchísimo.",
      "Y no te voy a mentir, te extraño. Te extraño demasiado. Extraño poder ir a verte, recogerte, compartir aunque sean unos minutitos contigo. A veces quisiera tenerte cerquita y simplemente pasar el rato juntos, sin necesidad de hacer nada extraordinario.",
      "Y no quiero que confundas esto, amor mío. No te digo estas cosas porque no pueda vivir sin ti, porque sé que puedo hacerlo. Pero la verdad es que no quiero que mi vida se limite a estar lejos de ti cuando tengo tantas ganas de compartirla contigo. Me apetece estar a tu lado, pasar mi tiempo libre contigo, webear, jugar, trabajar si hace falta, salir, conversar o simplemente hacer cualquier cosa, siempre que podamos compartirla juntos.",
      "Y quiero que tengas presente algo, Geral: en este momento, hoy, estoy enamorado de ti. Me gustas muchísimo y me atrevería a decirte que te amo demasiado. Eres una de las personas más importantes de mi vida y quiero que nunca dudes de lo mucho que significas para mí.",
    ],
  },
  {
    title: "Lo que me cuesta decirte",
    paragraphs: [
      "También quiero ser sincero contigo respecto a algo que a veces me cuesta reconocer. Hay momentos en los que me siento insuficiente. Siento que no tengo demasiado que ofrecerte más allá de mi cariño y de todo el amor que te tengo. Y a veces me pregunto si eso será suficiente. No porque no quiera darte más, sino precisamente porque me encantaría poder hacerlo.",
      "Es verdad que actualmente no trabajo. Para serte sincero, nunca había tenido la necesidad de buscar uno, porque hasta ahora había enfocado mis esfuerzos en mis estudios y en prepararme para ser bueno en mi profesión. Pero ahora estoy buscando trabajo, y quiero que sepas una de las razones por las que también estoy haciendo ese esfuerzo.",
      "Quiero verte más durante las vacaciones. Quiero salir contigo, comer contigo, invitarte a algún lugar, hacer más planes y seguir construyendo recuerdos bonitos a tu lado. Quiero tener la posibilidad de compartir más cosas contigo y no tener que preocuparme tanto por si puedo permitirme hacerlas.",
      "Y aunque conseguir trabajo no estaba precisamente entre mis planes inmediatos, lo estoy intentando. Porque quiero darme esa oportunidad de compartir más tiempo contigo. No me pesa tener que esforzarme por ello. Al contrario, me hace ilusión pensar en todas las cosas que podríamos hacer.",
      "Quizás todo esto parezca una manera muy larga de decirte cuánto me importas, pero creo que necesitaba expresártelo. Hemos pasado por nuestros altibajos y, a pesar de todo, seguimos aquí. Yo te quiero muchísimo, Geral, y quiero seguir construyendo esto contigo. Esta vez siento que estamos en la misma página, que ambos queremos lo mismo y que podemos seguir avanzando juntos.",
      "Y hay algo más que quiero que entiendas, mi amor. Sé que ahora mismo no puedo complacerte en todo. Me faltan muchas cosas por conseguir. No puedo ayudarte ni económicamente, apoyarte como quisiera o hacer que tus días más pesados sean un poquito más ligeros. Me encantaría poder llenarte de detalles, invitarte a salir cuando quieras y tener mil maneras de demostrarte mi cariño, pero para muchas de esas cosas también se necesita dinero, y actualmente no cuento con todo lo que quisiera.",
      "Espero poder cambiar eso poco a poco.",
      "Pero, Geral, amada mía, no te escribo esto para hacerte sentir que me debes algo, ni para recalcarte todo lo que hago o quisiera hacer por ti. Tampoco quiero que sientas que tienes que conformarte con menos. Lo que quiero es que entiendas que, aunque hoy no tenga muchas cosas para ofrecerte, eso no significa que no quiera darte muchísimo más.",
    ],
  },
  {
    title: "Lo que quiero construir",
    paragraphs: [
      "Confío en mí, en mis capacidades y en el futuro que puedo construir. Sé que todavía me falta camino por recorrer y que no todo va a salir como lo planeo, pero tengo muchas ganas de salir adelante. Y me hace ilusión pensar que, mientras voy consiguiendo mis metas, también podré compartir contigo muchas de esas alegrías.",
      "El futuro es incierto, eso lo sé. No puedo prometerte que todo será perfecto ni que nunca nos faltará nada. Pero sí puedo decirte que, cada día que compartas conmigo, voy a procurar hacer todo lo que esté a mi alcance para que te sientas querida, para que la pases bonito y para que podamos seguir creando recuerdos que algún día nos guste recordar.",
      "Así que, guapa, si algún día vuelves a leer esto, recuerda que no te estoy hablando de lo que sentía cuando recién te conocí, ni de lo bonito que fue nuestro primer beso, ni de aquellos primeros meses. Te estoy hablando de lo que siento hoy, después de todo lo que hemos vivido.",
      "Hoy te sigo eligiendo, sigo teniendo ganas de verte, de escucharte, de abrazarte y de compartir mis días contigo.",
    ],
  },
];

const emphasized = "Espero poder cambiar eso poco a poco.";

export function Day09() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">09</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Presente
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Lo que siento
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            por ti, hoy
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

        <p className="mt-7 border-l-2 border-gold/45 pl-5 font-script text-[1.45rem] italic leading-snug text-burgundy sm:text-[1.7rem]">
          {salutation}
        </p>

        {sections.map((section) => (
          <section key={section.title} className="mt-9">
            <StorySectionLabel>{section.title}</StorySectionLabel>
            <div className="mt-5 space-y-5 text-pretty text-[0.97rem] leading-[1.9] text-espresso/80 sm:text-[1.02rem]">
              {section.paragraphs.map((paragraph) => (
                <Fragment key={paragraph}>
                  {paragraph === emphasized ? (
                    <p className="py-1 text-center font-script text-2xl italic leading-snug text-burgundy sm:text-3xl">
                      {paragraph}
                    </p>
                  ) : (
                    <p>{paragraph}</p>
                  )}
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
        <p className="relative mt-6 text-balance font-script text-[2rem] italic leading-tight text-burgundy sm:text-4xl">
          Te quiero, te aprecio y te amo muchísimo, querida mía.
        </p>
        <p className="relative mt-3 text-balance font-script text-[1.5rem] italic leading-snug text-espresso/65 sm:text-2xl">
          No lo olvides nunca, mi niña preciosa.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Lo que siento por ti, hoy · Día 09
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
