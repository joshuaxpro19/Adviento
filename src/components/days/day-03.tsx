import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Ornament } from "@/components/ornament";
import { PhotoFrame } from "@/components/days/photo-frame";
import { StorySectionLabel } from "@/components/days/story-parts";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const intro =
  "Sorry por la demora, mi niña, pero ya estamos aquí. JAJAJA. Para este tercer día quiero hablarte de uno de los días más bonitos de mi vida: el día en que te pedí que fueras mi enamorada.";

const sections = [
  {
    title: "La decisión",
    paragraphs: [
      "Dios mío, me siento como un niño cuando recuerdo todo esto. JAJAJA. Me acuerdo perfectamente de lo emocionado que estaba después de nuestras dos primeras citas. Recuerdo que hablaba muchísimo con mis primos y les contaba lo mucho que me gustabas: «Me gusta muchísimo esta chica, me da cuerda, se ríe conmigo, me divierto con ella, es muy bonita y quiero salir con ella». Y ellos, como buenos primos, no hacían más que hacerme mrd porque decían: «El pata apenas la conoce una semana y ya la quiere hacer su flaca». JAJAJAJA.",
      "Yo simplemente les decía: «¿Para qué esperar? Se nota que hay interés, me gusta y quiero estar con ella». Y es que, amor, yo ya estaba decidido. Me gustabas muchísimo y quería intentar algo bonito contigo.",
    ],
  },
  {
    title: "Los nervios",
    paragraphs: [
      "Aunque había un pequeño problema... nunca había besado a alguien. JAJAJAJA.",
      "No te imaginas lo nervioso que estaba por eso. Recuerdo que conversando con mi mamá me soltó una frase que me dejó traumado: «Hijo, una mujer puede perder el interés porque un hombre no sabe besar». HUBIERAS VISTO MI CARA DE TERROR. JAJAJAJA. Literalmente tuve que ver un montón de videos y hasta practicar con mi propia mano el día anterior. No quería hacer el ridículo contigo, quería que todo saliera bien. Ahora que lo pienso, qué vergüenza, pero también qué bonito que estuviera tan preocupado por algo tan pequeño porque quería darte una buena primera experiencia conmigo.",
    ],
  },
  {
    title: "El reencuentro",
    paragraphs: [
      "Llegó el día que habíamos acordado vernos. Y fue bastante curioso porque esta vez fui a recogerte a tu trabajo. Para ese entonces ya me habías convertido en un hater de Konecta. JAJAJAJA. Me contaste que toda tu familia se había ido al Alto y que podías pasar la tarde conmigo, así que fui a esperarte afuera.",
      "Siempre voy a recordar lo nervioso que me ponías cada vez que iba a verte. No importaba cuántas veces nos hubiéramos encontrado, siempre tenía esa emoción de volver a verte. Cuando saliste, estabas hermosísima, como siempre. Y luego te pregunté qué te gustaría hacer.",
      "Primero fuimos a comer al chifa. Me da mucha risa recordar lo duritos que éramos para conversar. A veces parecía que no teníamos temas de conversación o que todavía nos faltaba confianza. Y como ambos estábamos nerviosos, yo pensaba: «Chmr, la estoy aburriendo, ¿de qué hablamos ahora?». Terminamos comiendo un mostrito entre los dos y conversando como podíamos.",
      "Después fuimos al Parque de las Aguas para seguir pasando la tarde juntos. Estabas preciosa, mi niña. Recuerdo que poco a poco empezamos a conversar más, y yo tenía esos momentos en los que simplemente me perdía mirándote. Tu rostro, tu sonrisa, tus ojitos... Dios mío, qué bonita eras y qué bonita sigues siendo.",
      "Luego nos movimos a otra parte del parque y te acostaste en mi regazo. Me contaste que querías pintarte el cabello y que ya te lo habías cortado antes. Son de esas conversaciones que quizás parecen simples, pero que yo disfrutaba muchísimo porque estaba conociendo más de ti. Me gustaba escucharte, saber qué cosas querías hacer y conocer esos pequeños detalles que te hacían ser tú.",
    ],
  },
  {
    title: "En tu casa",
    paragraphs: [
      "Después fuimos a tu casa. Y jajajaja, esa fue la primera vez que fui. Literalmente estaba desbloqueando el mapa, pensando: «Ojalá pueda encontrar el bus después». JAJAJAJA. No conocía muy bien la zona y ya estaba aventurándome por ahí por verte.",
      "Llegamos, te fuiste a cambiar y nos quedamos conversando un montón. Tanto que se nos hizo de noche sin darnos cuenta. Y llegó ese momento en el que ambos sabíamos que queríamos besarnos. Amor, no te voy a mentir, estaba recontra nervioso. Nunca había hecho algo así y, como ya sabes, tampoco tenía experiencia besando. Así que te pedí permiso y todo. Dios mío, qué vergüenza recordar lo tímido que era. JAJAJAJA.",
    ],
  },
  {
    title: "El primer beso",
    paragraphs: [
      "Pero me diste tu permiso, me acerqué a ti y nos dimos nuestro primer beso.",
      "Mi primer beso.",
      "Geral, nunca voy a olvidar ese momento. De verdad fue algo demasiado bonito para mí. Quizás no te imaginas lo especial que fue, pero estaba viviendo algo que nunca antes había experimentado. Y encima estaba ocurriendo con la chica que tanto me gustaba.",
      "No te voy a mentir, guapa, no tenía ni idea de cómo besar. Pero cuando me dijiste «qué rico besas», mi reacción fue de absoluto desconcierto. Sentí un alivio increíble. No te imaginas la sorpresa que me llevé al descubrir que, aparentemente, sí era bueno. Yo estaba alucinando.",
      "Y cuando te conté que era mi primera vez besando, tu cara de incredulidad fue lo mejor. Me dijiste «yaaa que va a ser tu primera vez, ya me la creo» y luego pasaste a un «nicagando, no puede ser tu primera vez besando» y tuve que repetirte un montón de veces que hablaba en serio. Hasta por ratos volvías a preguntarme: «¿En serio nunca has besado antes?» mientras me agarrabas de los cachetes y me mirabas y decías que con lo lindo que era te sorprendía. JAJAJAJA. Me daba muchísima gracia tu reacción. Estabas tan linda, Dios mío.",
      "Después de besarte me quedé todavía más embobado contigo. Ya me gustabas muchísimo, pero ese día sentí que quería algo más contigo. Quería que fueras tú, quería seguir compartiendo mis días contigo y quería intentar construir algo bonito a tu lado.",
    ],
  },
  {
    title: "La pregunta",
    paragraphs: [
      "Así que me dije: «Ya, lo haré de una buena vez. No quiero esperar más».",
      "Y te dije: «Mira, yo sé que tal vez parezca muy rápido y todo, pero llevo una semana y me gustas mucho. Quiero que seas mi flaca».",
      "JAJAJAJA. Qué directo era este hombre, por Dios.",
      "Y para mi sorpresa, ¡me dijiste que sí!",
      "No sabes lo feliz que me hiciste ese día. Sentí una emoción que no sabía ni cómo expresar. Estaba dichoso, feliz, realizado, con todas las neuronas quemadas. JAJAJAJA. Había pasado de ser ese chico que se ponía nervioso pensando qué escribirte, que no sabía cómo conversar contigo y que practicaba con su mano para darte un buen primer beso, a ser oficialmente tu enamorado.",
      "Y ahora sí podía decir que tenía una enamorada. ¡Y ERAS TÚ!",
      "Recuerdo que después tuve que regresar al Gechisa porque ya era bastante tarde. Pero, sinceramente, me importaba tan poco todo que terminé caminando y llegué de milagro al último bus. JAJAJAJA. Creo que ni el cansancio ni la hora podían quitarme la felicidad que tenía encima.",
      "Esa noche me fui a dormir con una sonrisa enorme. Había sido uno de los días más bonitos de mi vida y sentía que estaba comenzando algo que quería cuidar muchísimo.",
    ],
  },
  {
    title: "Ahora",
    paragraphs: [
      "Y mira dónde estamos ahora, amor. Quién diría que aquel chico que conociste hacía apenas unos días, que estaba muerto de nervios por darte un beso y que no podía creer que le estuvieras haciendo caso, terminaría escribiéndote estas cartas para recordarte lo feliz que fue cuando le dijiste que sí.",
      "Si pudiera volver a ese día, volvería a esperarte afuera de Konecta, volvería a invitarte tu mostrito, volvería a acompañarte al parque, volvería a ponerme nervioso cuando te acercaras y volvería a preguntarte si podía besarte.",
      "Y, por supuesto, volvería a hacerte la misma pregunta.",
      "Porque entre todas las cosas que pudieron pasar aquel día, una de las que más agradezco es que hayas aceptado ser mi enamorada.",
      "Te quiero muchísimo, mi niña. Gracias por haberme dado ese primer beso y por haberme permitido comenzar esta historia contigo.",
    ],
  },
];

export function Day03() {
  return (
    <article className="w-full">
      <header className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border border-gold/50 bg-cream/70 shadow-soft">
          <span className="font-display text-2xl leading-none text-burgundy">03</span>
          <span className="mt-1 text-[0.45rem] uppercase tracking-[0.28em] text-forest/60">
            Sí
          </span>
        </div>
        <p className="mt-6 text-[0.55rem] uppercase tracking-[0.34em] text-forest/60">
          Nuestra historia
        </p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,7.5vw,3.8rem)] font-medium leading-[0.95] tracking-[-0.03em] text-espresso">
          El día en que
          <span className="mt-2 block font-script text-[clamp(2rem,8vw,3.6rem)] font-normal italic leading-[0.95] text-burgundy">
            te convertiste en mi enamorada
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
                  const highlight =
                    paragraph === "Mi primer beso." ||
                    paragraph === "Y para mi sorpresa, ¡me dijiste que sí!";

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

            {section.title === "La pregunta" ? (
              <PhotoFrame
                src="/dias/dia-3/foto-dia-3.jpeg"
                alt="Recuerdo del día en que Geraldine aceptó ser mi enamorada"
                width={1599}
                height={1200}
                caption="El día en que me dijiste que sí."
                wide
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
          Feliz día 3, mi amor.
        </p>
        <p className="relative mt-3 text-balance font-script text-lg italic leading-snug text-espresso/65 sm:text-xl">
          Este fue el día en que dejamos de ser dos personas conociéndonos y
          comenzamos a ser nosotros.
        </p>
        <p className="relative mt-6 font-script text-lg italic leading-snug text-espresso/60">
          {site.letter.signature}
        </p>
        <p className="relative mt-6 text-[0.5rem] uppercase tracking-[0.3em] text-forest/50">
          El día en que dijiste sí · Día 03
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
