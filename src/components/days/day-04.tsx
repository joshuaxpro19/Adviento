import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PhotoGallery } from "@/components/days/photo-gallery";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const intro =
  "Hoy quiero hablarte de algo que quizás nunca te he contado de esta manera. No es una cita en particular, ni un día en el que haya pasado algo extraordinario. Quiero hablarte de todos esos días en los que simplemente podía verte.";

const sections = [
  {
    title: "Cada esfuerzo",
    paragraphs: [
      "Me acuerdo perfectamente de que, por aquel entonces, hice todo lo que estuvo a mi alcance para ir a verte. Cambiaba planes, buscaba cualquier oportunidad y hacía lo posible para coincidir contigo. Estábamos de vacaciones y siempre me dio cólera con la vida haberte conocido justo cuando había terminado el ciclo. JAJAJA. ¡Qué mala suerte la mía! Yo quería verte todos los días y no siempre podía hacerlo.",
      "Pero, ¿sabes qué? Nunca me privé de hacer esas cosas por ti, porque valías y sigues valiendo cada esfuerzo. Me moría por verte, me emocionaba saber que iba a pasar tiempo contigo y, aunque a veces fuera solamente un ratito, conseguías alegrarme el día. Me gustabas, me encantas y, sobre todo, te amaba y te sigo amando.",
    ],
  },
  {
    title: "Nosotros al principio",
    paragraphs: [
      "También recuerdo cómo éramos nosotros al principio. JAJAJAJA. Por celular conversábamos muchísimo, pero cuando estábamos en persona a veces éramos un poquito secos. Parecía que se nos olvidaban todos los temas de conversación. Pero cuando agarrábamos confianza, ¡DIOS MÍO! Hablábamos por montones. Me encantaba descubrir esa parte de ti, tus ocurrencias, tus tonterías, nuestras conversaciones sin sentido y todas esas cosas que poco a poco nos hacían sentir más cómodos el uno con el otro.",
      "Disfrutaba mucho tu forma de ser. No necesitabas hacer nada especial para entretenerme, simplemente me gustaba compartir contigo. Cada vez me encantabas más porque iba conociendo a la Geral que estaba detrás de esa chica hermosa que me había llamado tanto la atención desde el primer día.",
    ],
  },
  {
    title: "Tu forma de hablar",
    paragraphs: [
      "Y hablando de las cosas que me enamoraron de ti, hay algo curioso que siempre me fascinó: tu forma de hablar. Más allá de lo hermosa que eras, había algo en tu voz que me encantaba. No sé explicarlo, pero siempre escuché algo diferente en ella. Me gustaba escucharte hablar, incluso cuando me contabas las cosas más sencillas. Después fui enamorándome de tus gestos, de tu mirada tan linda, de tu sonrisa y de la manera en que me tratabas.",
      "Me gustaba cómo podía ser yo contigo, incluso con toda mi emoción y mi inexperiencia. Siempre me pareciste alguien demasiado especial, hermosa mía. Y mientras más detalles descubría de ti, más motivos encontraba para seguir queriéndote.",
    ],
  },
  {
    title: "Pequeñas aventuras",
    paragraphs: [
      "También estaban nuestras pequeñas aventuras. JAJAJA. A veces salíamos sin coordinar demasiado, simplemente porque quería verte. Aunque debo admitir que me agobiaba un poquito no saber qué hacer cuando llegaba y no teníamos ningún plan. JAJAJAJA. Pero al final terminábamos pasando la tarde conversando, caminando o haciendo cualquier cosa.",
      "Y es curioso, porque yo podía llegar sin tener la menor idea de qué haríamos, pero sabía que iba a disfrutar. Me bastaba con tenerte a mi lado. Me encanta tu compañía, me encanta pasar tiempo contigo y siento que las horas pasan volando cuando estamos juntos. Me divierto, disfruto cada momento y todo eso es porque estoy contigo, preciosa. Sea cual sea el plan, tú conseguías convertirlo en un gran día para mí.",
    ],
  },
  {
    title: "Verte llegar",
    paragraphs: [
      "Y hay algo que sigue pasando hasta ahora: siempre me pones nervioso cuando voy a verte, mujer. JAJAJAJA. No importa cuántas veces nos hayamos encontrado, todavía hay ocasiones en las que me emociono cuando sé que voy a verte. Más de una vez me ha tocado esperarte mientras salías de tu casa o verte venir desde lejos cuando quedábamos en encontrarnos.",
      "No sé si te has dado cuenta, pero siempre sonrío cuando te veo llegar hacia mí. A veces simplemente me quedo contemplándote mientras te acercas. Me gusta verte, me gusta tu carita y me sigue pareciendo increíble tener a una mujer tan hermosa frente a mí. Es una sensación muy bonita, porque entre tantas cosas que pueden pasar durante el día, verte llegar siempre ha sido una de mis favoritas.",
    ],
  },
  {
    title: "Tus días",
    paragraphs: [
      "Y tampoco puedo olvidarme de nuestras conversaciones. Me encantaba saber cómo te había ido, qué habías hecho, qué cosas te habían pasado y cómo te sentías. Y me sigue encantando. Recuerdo mis primeros sacrificios para levantarme temprano y darte los buenos días. JAJAJA. También cómo ponía mi alarma a las 2 p. m. para esperarte despierto y preguntarte cómo te había ido en el trabajo.",
      "Quizás parezcan detalles pequeños, pero para mí nunca lo fueron. Me gustaba saber de ti, formar parte de tu día y que me contaras tus cosas. Nunca me aburría escuchándote, aunque me contaras algo parecido a lo del día anterior. Y quiero que sepas que eso no ha cambiado. Puedes contarme cómo estuvo tu día, qué hiciste, qué te molestó, qué te hizo reír o cualquier tontería que se te ocurra. Nunca vas a aburrirme por querer compartir tu vida conmigo. Me encanta escucharte, bb.",
    ],
  },
  {
    title: "Las fotografías",
    paragraphs: [
      "Y por último, quiero contarte algo sobre las fotografías que tienes en esta carta.",
      "Tú no sabes cuántas veces te he tomado fotos sin que te dieras cuenta. JAJAJA. No lo hacía para molestarte ni para hacerte pasar vergüenza. Simplemente me encantaba verte y quería guardar un recuerdo de esos momentos. A veces eran fotografías rápidas, otras veces estabas distraída o ni siquiera sabías que te estaba mirando.",
      "Pero me gustaba tenerlas porque sabía que algún día podría volver a verlas y recordar lo que estaba pasando en ese instante. Quizás tú solamente estabas caminando, conversando o haciendo cualquier cosa, pero yo estaba ahí, disfrutando de tenerte cerca.",
      "Y ahora, cuando vuelvo a mirar esas fotografías, me da muchísima nostalgia. Recuerdo dónde estábamos, qué estábamos haciendo y lo feliz que me sentía en esos momentos. Me gusta pensar que, sin darme cuenta, fui guardando pequeños pedacitos de nuestra historia.",
    ],
  },
  {
    title: "Lo cotidiano",
    paragraphs: [
      "Porque al final, amor, no todos nuestros recuerdos tenían que ser grandes acontecimientos. Muchos de mis favoritos son precisamente esos momentos en los que no hacíamos nada extraordinario, pero estábamos juntos.",
      "Y si algo he aprendido durante todo este tiempo es que no necesito un plan increíble, un lugar bonito ni una ocasión especial para disfrutar contigo.",
      "Me basta con verte llegar, escucharte hablar, reírme de tus tonterías, abrazarte y pasar un ratito a tu lado.",
    ],
  },
];

const closingHighlight =
  "Me basta con verte llegar, escucharte hablar, reírme de tus tonterías, abrazarte y pasar un ratito a tu lado.";

export function Day04() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">04</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Días
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,8vw,3.9rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          Mis días favoritos
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            eran los que podía verte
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
                {section.paragraphs.map((paragraph) => {
                  const highlight = paragraph === closingHighlight;

                  return (
                    <p
                      key={paragraph}
                      className={cn(
                        highlight &&
                          "py-2 text-center font-script text-2xl italic leading-snug text-burgundy",
                      )}
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </section>

            {section.title === "Las fotografías" ? (
              <PhotoGallery
                photos={[
                  {
                    src: "/dias/dia-4/foto-de-ella-1.jpeg",
                    alt: "Geraldine en el Real Plaza, una foto que guardé sin que se diera cuenta",
                    width: 1200,
                    height: 1600,
                  },
                  {
                    src: "/dias/dia-4/foto-de-ella-2.jpeg",
                    alt: "Geraldine sonriendo de noche, una foto que guardé sin que se diera cuenta",
                    width: 1200,
                    height: 1600,
                  },
                ]}
                caption="Dos momentos que guardé sin que te dieras cuenta."
              />
            ) : null}
          </div>
        ))}
      </div>

      <section className="mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-5 py-9 text-center shadow-soft sm:px-10 sm:py-11">
        <StorySectionLabel>Mi fondo de pantalla</StorySectionLabel>
        <div className="mx-auto mt-6 w-full max-w-[15rem] rounded-[24px] border border-gold/50 bg-[#fbf6ee] p-2.5 shadow-paper sm:max-w-[17rem]">
          <div className="overflow-hidden rounded-[18px]">
            <Image
              src="/dias/dia-4/foto-juntos.jpeg"
              alt="Nuestra foto juntos, la que tengo de fondo de pantalla"
              width={896}
              height={1599}
              quality={85}
              sizes="(max-width: 640px) 60vw, 272px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
        <p className="mx-auto mt-5 max-w-sm font-script text-lg italic leading-snug text-espresso/60">
          La foto que tengo de fondo de pantalla, para poder ver tu carita
          siempre.
        </p>
      </section>

      <section className="relative mt-8 overflow-hidden rounded-[24px] border border-gold/35 bg-cream/60 px-6 py-10 text-center shadow-soft sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <Ornament />
        <p className="relative mt-6 text-balance font-script text-[1.55rem] italic leading-snug text-burgundy sm:text-3xl">
          Porque mis días favoritos nunca fueron necesariamente los que tenían
          algo especial planeado, sino aquellos en los que podía compartirlos
          contigo.
        </p>
        <p className="relative mt-5 font-script text-xl italic leading-snug text-espresso/65">
          Te amo muchísimo, mi preciosa.
        </p>
        <p className="relative mt-5 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          Mis días favoritos · Día 04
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
