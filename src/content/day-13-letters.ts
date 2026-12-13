export type LetterBlock = {
  kind: "paragraph" | "emphasis";
  text: string;
};

export type Letter = {
  id: string;
  number: string;
  title: string;
  theme: string;
  icon: "moon" | "cloud" | "heart";
  blocks: LetterBlock[];
  signoff: string;
};

const paragraph = (text: string): LetterBlock => ({ kind: "paragraph", text });
const emphasis = (text: string): LetterBlock => ({ kind: "emphasis", text });

export const letters: Letter[] = [
  {
    id: "extrananza",
    number: "01",
    title: "Ábreme cuando algún día me extrañes",
    theme: "Para los días en los que la distancia pesa.",
    icon: "moon",
    blocks: [
      paragraph(
        "Ay, mi niña hermosa, no hay día en el que no quiera estar contigo. A veces me pongo a pensar en todas esas cosas tan sencillas que quisiera hacer a tu lado: simplemente webear, comer contigo, jugar, salir, acompañarte al trabajo o pasar una tarde sin tener absolutamente nada planeado.",
      ),
      paragraph(
        "Más de una vez me he permitido darme el gusto de imaginar una vida contigo, amor. Y no hablo solamente de grandes viajes o momentos extraordinarios, sino de esas pequeñas cosas que terminan haciendo bonita la vida. Despertar y saber que estás ahí, compartir nuestras comidas, molestarnos por cualquier tontería, acompañarnos en nuestras responsabilidades y tenerte cerquita para darte todos los mimos que te mereces.",
      ),
      paragraph(
        "Te extraño muchísimo, probablemente más de lo que te imaginas. A veces me da pena pensar en todas las cosas que podríamos estar haciendo si no tuviéramos esta distancia de por medio. Nuestros horarios, las dificultades para coincidir y todas esas ocasiones en las que simplemente quisiera verte, pero no puedo.",
      ),
      paragraph(
        "Quisiera estar a tu lado, consentirte, complacerte, llenarte de besitos, hacerte reír, divertirnos, tomar algo juntos y disfrutar de nuestra intimidad. Quiero compartir contigo todas esas facetas de nuestra relación, desde las más tiernas hasta las más traviesas, jasjajs.",
      ),
      paragraph(
        "Y sabes, amor, somos jóvenes, todavía tenemos muchísimas cosas por vivir y descubrir. Hay tantos momentos que me gustaría experimentar contigo que a veces ni siquiera sé por dónde empezar.",
      ),
      paragraph(
        "Así que, si algún día me extrañas, quiero que sepas que aquí hay alguien que también está contando los días para volver a verte. Que tiene muchísimas ganas de abrazarte y que, aunque no pueda estar físicamente contigo en ese momento, te lleva presente en sus pensamientos.",
      ),
      paragraph(
        "Te quiero muchísimo, mi niña. Ojalá pronto podamos dejar de extrañarnos tanto y empezar a acumular más momentos juntos.",
      ),
    ],
    signoff: "Con muchísimo amor, tu enamorado.",
  },
  {
    id: "dia-dificil",
    number: "02",
    title: "Ábreme cuando tengas un día difícil",
    theme: "Para cuando todo se sienta cuesta arriba.",
    icon: "cloud",
    blocks: [
      paragraph(
        "Geral, amada mía, sé que la vida no siempre es sencilla. Más de una vez nos da patadas en el culo sin siquiera haber hecho algo para merecerlo. Hay días en los que parece que todo se junta, que las cosas no salen como queremos y que, por más esfuerzo que pongamos, nada termina siendo suficiente.",
      ),
      paragraph(
        "Y quiero que sepas que te entiendo, preciosa. Sé que te esfuerzas muchísimo, que tienes responsabilidades, preocupaciones y un montón de cosas que atender. Quizás no siempre pueda estar ahí para ver todo lo que haces, pero eso no significa que no lo valore. Me doy cuenta de cuánto te esfuerzas y admiro muchísimo esa parte de ti.",
      ),
      paragraph(
        "Amor, quiero recordarte que no tienes que poder con todo siempre. No tienes que ser fuerte todos los días, tampoco tienes que fingir que estás bien cuando no lo estás. Si necesitas llorar, hazlo. Si necesitas descansar, descansa. Si necesitas tomarte un momento para ti, hazlo sin sentirte culpable. Incluso las personas más fuertes necesitan detenerse de vez en cuando.",
      ),
      paragraph(
        "Yo también he tenido momentos bastante difíciles y, si algo he aprendido, es que las etapas malas no duran para siempre. A veces cuesta verlo mientras estamos atravesándolas, pero las cosas cambian, los problemas encuentran solución y poco a poco vuelven esos días en los que podemos respirar tranquilos y sonreír sin tantas preocupaciones.",
      ),
      paragraph(
        "Y quiero que recuerdes algo, mi niña: hay alguien que cree muchísimo en ti. Alguien que ve todo lo que haces, que reconoce tus esfuerzos y que se siente orgulloso de la mujer que eres.",
      ),
      paragraph(
        "No quiero que midas tu valor por lo productiva que fuiste hoy, por cuánto lograste hacer o por si cumpliste todas tus expectativas. Para mí sigues siendo una persona maravillosa incluso en esos días en los que sientes que no has conseguido nada.",
      ),
      paragraph(
        "Así que, si hoy las cosas no salieron bien, no pasa nada, amor. Mañana será otra oportunidad. Ve a tu ritmo, respira y no seas tan dura contigo misma.",
      ),
      paragraph(
        "Y si necesitas hablar, desahogarte, llorar o simplemente contarme lo horrible que estuvo tu día, aquí estoy. No siempre tendré una solución para todo, pero siempre voy a querer escucharte.",
      ),
      paragraph(
        "Te amo, preciosa. No olvides lo mucho que vales, incluso en esos días en los que tú misma pareces olvidarlo.",
      ),
    ],
    signoff: "Con cariño, tu persona que siempre cree en ti.",
  },
  {
    id: "sentirte-amada",
    number: "03",
    title: "Ábreme cuando simplemente quieras sentirte amada",
    theme: "Para recordarte lo mucho que te quiero.",
    icon: "heart",
    blocks: [
      paragraph(
        "Ay, vida mía, esta pequeña carta es para recordarte algo que espero que nunca olvides: eres una mujer a la que quiero muchísimo, alguien que llegó a mi vida y terminó ocupando un lugar muy especial en mi corazón.",
      ),
      paragraph(
        "A veces quisiera encontrar las palabras exactas para explicarte todo lo que siento por ti, pero parece que nunca son suficientes. Te amo, me encantas, me fascinas y me haces muy feliz. Y no solamente por las cosas bonitas que compartimos, sino también por el simple hecho de que seas tú.",
      ),
      paragraph(
        "Me gusta tenerte en mi vida. Me gusta saber de ti, preguntarte cómo estuvo tu día, escuchar tus historias, conocer tus ocurrencias y descubrir cosas nuevas sobre ti. Me gusta cuando me cuentas algo con mucha emoción, cuando te ríes, cuando me muestras alguna tontería que encontraste y cuando compartes conmigo hasta los detalles más insignificantes de tu día.",
      ),
      paragraph(
        "Me encanta poder llamarte mi enamorada, mi niña, mi amor. No sabes lo bonito que se siente tener a alguien a quien dedicarle tantas palabras, canciones, pensamientos y pequeños detalles. De hecho, si te soy sincero, creo que ya te he dedicado tantas cosas que podría hacer una colección entera solamente de todo lo que me recuerdas, jasjajs.",
      ),
      paragraph(
        "Y quiero agradecerte por algo, Geral. Gracias por permitirme conocerte, por compartir conmigo tantas partes de tu vida y por darme la oportunidad de experimentar este cariño tan bonito. Gracias por hacerme recordar que todavía puedo ilusionarme, confiar, emocionarme por alguien y tener tantas ganas de compartir mi tiempo con otra persona.",
      ),
      paragraph(
        "Me siento muy afortunado de haberte conocido. Y si pudiera regresar a aquel 22 de agosto, volvería a tener aquella conversación contigo, volvería a conocerte y volvería a interesarme por esa chica que, sin saberlo, terminaría convirtiéndose en alguien tan importante para mí.",
      ),
      paragraph(
        "No quiero que pienses que necesitas hacer algo extraordinario para merecer todo este cariño. No necesitas arreglarte, demostrarme nada, tener un buen día o estar siempre de buen humor. Me encanta compartir contigo tus diferentes facetas, incluso esas en las que estás despeinada, renegando, haciendo alguna de tus ocurrencias o simplemente siendo mi guapa de siempre.",
      ),
      paragraph(
        "Así que, si hoy abriste esta carta porque necesitabas sentirte querida, quiero que te quedes con esto:",
      ),
      emphasis(
        "Te amo, Geral. Me encanta la mujer que eres, me hace feliz tenerte en mi vida y me siento muy afortunado de poder llamarte mi enamorada.",
      ),
      paragraph(
        "Y aunque probablemente nunca termine de encontrar las palabras suficientes para explicártelo, espero que mis detalles, mis cartas, mis abrazos y mi manera de quererte te lo recuerden constantemente.",
      ),
      paragraph(
        "Te quiero muchísimo, mi niña preciosa. Nunca dudes de que eres alguien muy especial para mí.",
      ),
    ],
    signoff: "Con todo mi amor, hoy y mientras sigamos eligiéndonos.",
  },
];
