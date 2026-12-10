/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Mi flakita
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama", él). Recibe: 😊Mi flakita😊. Aniversario: n/a. Contraseña: flakita.
   Sin historia escrita: el cliente mandó dos textos en imagen ("Te elijo" y el reel "Tal vez no soy
   el mejor hombre…"), usados textuales en las películas 0 y 1.
   18 fotos del cliente + 1 video (playa, sin audio) + 16 animaciones hechas para este pedido
   + 6 clips de stock (orilla, palmeras, atardecer, manos, juntos, mar-aereo).
   Canciones del cliente, cada una desde su clímax: I'm Missing You (Sunjae), Love, Maybe (MeloMance).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Mi flakita",
    apodos: ["mi flakita", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Entre el mar y tú",
    primeraCita: "",
    cancion: "I'm Missing You",
    artista: "Sunjae",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de ser"],
    suenos: ["Elegirte cada mañana", "Ser mejor persona para ti", "Volver a construir juntos"],
    mensajeFinal: "Te amo, mi flakita. Tal vez no soy el mejor hombre, pero cada día lucho por ser mejor para ti. Y cada mañana, sin dudarlo, te vuelvo a elegir. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-flakita"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p18"), t1: fo("p02"), t2: fo("p04"),
    t3: fo("p03"), t4: fo("p12"), t5: fo("p05"),
    t6: fo("p15"), t7: fo("p13"),
    final: fo("p18"),
    puzzle: fo("p02"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/missing-a.mp3",
      "assets/audio/love-b.mp3",
      "assets/audio/missing-b.mp3",
      "assets/audio/love-a.mp3",
      "assets/audio/love-b.mp3"
    ],
    canciones: [
      "I'm Missing You · Sunjae",
      "Love, Maybe · MeloMance",
      "I'm Missing You · Sunjae",
      "Love, Maybe · MeloMance",
      "Love, Maybe · MeloMance"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "flakita",
    pistaPassword: "Como te digo de cariño",
    estreno: ""
  };

  const notificacion = { whatsapp: "529844685958", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `El amor no es un destino al que se llega, sino una decisión que se toma cada mañana. Y cada mañana te vuelvo a elegir. ` +
              `4 películas y 1 serie de nuestra historia, para ti, mi flakita.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para mi flakita, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Mi flakita y quien te ama"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Te Elijo", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Contigo aprendí que el amor no es un destino al que se llega, sino una decisión que se toma cada mañana. Basada en una historia real.",
      creditos: cred(["Guion", "Te elijo, cada mañana"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Te Elijo", duracion: 136,
        descripcion: "La decisión que tomo cada mañana.",
        escenas: [
          V("titulo", "Mi flakita,", "esto es para ti."),
          Fv("p02", "Contigo aprendí que el amor", "no es un destino al que se llega,"),
          V("decision", "sino una decisión", "que se toma cada mañana."),
          Fv("p18", "Y cada mañana, sin dudarlo,", "te vuelvo a elegir."),
          V("teelijo", "Te vuelvo", "a elegir."),
          Fv("p12", "No por obligación", "ni por costumbre,"),
          Fv("p04", "sino porque cuando te miro, sigo viendo", "a la persona con la que quiero compartir"),
          V("palmeras", "lo lindo, lo difícil y también", "los días en los que toca reconstruir."),
          Fv("p13", "Amar no es solo sentir:", "también es elegir, cuidar"),
          V("construir", "y volver a construir juntos.", "Te elijo, hoy y siempre. ❤")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Cada Día Lucho por Ti", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Tal vez no soy el mejor hombre… pero cada día lucho conmigo mismo para ser mejor persona para ti.",
      creditos: cred(["Guion", "Lo que quiero que sepas"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Cada Día Lucho por Ti", duracion: 140,
        descripcion: "Lo que quiero que sepas.",
        escenas: [
          V("mejorhombre", "Tal vez no soy", "el mejor hombre…"),
          Fv("p05", "tal vez te decepciones", "de mí…"),
          Fv("p02", "pero quiero que sepas que cada día", "lucho conmigo mismo"),
          V("lucho", "para poder ser", "mejor persona para ti"),
          Fv("p17", "y amarte de la mejor manera", "que te mereces. 🥰"),
          Fv("p16", "Porque tú mereces", "lo más bonito de este mundo."),
          V("mereces", "Y yo quiero ser", "quien te lo dé."),
          Fv("p14", "No prometo ser perfecto,", "pero sí intentarlo cada día."),
          Fv("p18", "Contigo quiero aprender,", "crecer y ser mejor."),
          V("corazon", "Todo lo que soy", "es para ti, mi flakita. ❤")
        ],
        recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Mi Flakita", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Todo lo que me enamora de ti, mi flakita: tu sonrisa, tu mirada y tu forma de ser.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Mi Flakita", duracion: 106,
        descripcion: "Lo que me enamora de ti.",
        escenas: [
          V("flakita", "Lo que más amo", "de ti, mi flakita."),
          Fv("p04", "Tu sonrisa,", "que alegra cualquier día."),
          Fv("p15", "Tu mirada,", "que me desarma por completo."),
          Fv("p05", "Tus rizos", "y tu forma de ser."),
          V("hermosa", "Eres hermosa", "por dentro y por fuera."),
          Fv("p10", "Hasta en blanco y negro", "iluminas todo."),
          Fv("p01", "Cada versión de ti", "me enamora más."),
          Fv("p17", "Con lentes o sin lentes,", "eres mi persona favorita. 🤓"),
          V("afortunado", "Contigo soy", "el hombre más afortunado.")
        ],
        recompensa: "Cupón: un masaje cuando tú quieras 💆‍♀️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Entre el Mar y Tú", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Nuestros días frente al mar: arena, atardeceres y tú.",
      creditos: cred(["Guion", "Nuestros días en la playa"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Entre el Mar y Tú", duracion: 96,
        descripcion: "Nuestros días frente al mar.",
        escenas: [
          V("mar", "Entre el mar", "y tú."),
          Fv("p02", "Nuestros días en la playa", "son mis favoritos."),
          V("flakita-mar", "Verte feliz frente al mar", "es mi paisaje favorito."),
          Fv("p03", "Tú capturando el momento…", "y yo capturándote a ti. 📸"),
          Fv("p11", "Después de la lluvia", "siempre sale el arcoíris. 🌈"),
          V("orilla", "Caminar contigo", "a la orilla del mar."),
          Fv("p13", "Ver juntos", "el atardecer."),
          Fv("p18", "Tú, yo y el mar:", "no necesito nada más. 🌊"),
          V("atardecer", "Que nunca nos falten", "atardeceres juntos.")
        ],
        recompensa: "Cupón: un día de playa juntos 🏖️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Volver a Construir Juntos", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Amar no es solo sentir: también es elegir, cuidar y volver a construir juntos. Nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Mi Fotógrafa Favorita", duracion: 80,
          descripcion: "Siempre buscando la foto perfecta.",
          escenas: [
            Fv("p06", "Siempre buscando", "la foto perfecta…"),
            Fv("p07", "atenta a cada detalle", "de la naturaleza."),
            Fv("p08", "Y yo, atento", "a cada detalle tuyo."),
            V("camara", "Mi foto favorita", "siempre eres tú."),
            Fv("p09", "Cada lugar contigo", "se vuelve historia."),
            V("mar-aereo", "Y cada paisaje es más bonito", "si estás tú. 📸")
          ],
          recompensa: "Cupón: una sesión de fotos, yo soy tu fotógrafo 📷"
        },
        {
          titulo: "Lo Lindo y lo Difícil", duracion: 80,
          descripcion: "Juntos en todo.",
          escenas: [
            Fv("p12", "En lo lindo,", "siempre juntos."),
            V("manos", "En lo difícil,", "de la mano."),
            Fv("p10", "Y en los días", "en los que toca reconstruir…"),
            V("construir", "volveremos a construir,", "juntos."),
            Fv("p14", "Porque amar", "también es cuidar."),
            V("cuidar", "Y yo quiero cuidarte", "toda la vida.")
          ],
          recompensa: "Cupón: una cena, yo invito 🍽️"
        },
        {
          titulo: "Para Siempre Tú", duracion: 80,
          descripcion: "Hoy, mañana y siempre.",
          escenas: [
            Fv("p18", "Hoy, mañana", "y siempre:"),
            V("teelijo", "te elijo", "a ti."),
            Fv("p16", "Gracias por tu paciencia", "y por tu amor."),
            V("juntos", "Quiero caminar contigo", "todo lo que nos quede de vida."),
            Fv("p02", "Tú y yo,", "para siempre."),
            V("teamo", "Te amo, mi flakita.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p04"), texto: "El papel principal siempre fue tuyo, mi flakita." },
    { titulo: "Locación", img: fo("p03"), texto: "La playa, el mar y cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p18"), texto: "I'm Missing You · Love, Maybe" },
    { titulo: "Escenas eliminadas", img: fo("p17"), texto: "Ninguna. Cada foto tuya es mi escena favorita. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué fue lo primero que te gustó de mí?",
      "¿Qué momento nuestro te gustaría volver a vivir?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para mi flakita:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo primero que te gustó de mí: ${r[1]}. Yo todavía no termino de contar todo lo que me gusta de ti.

Lo que te gustaría volver a vivir: ${r[2]}. Lo viviría contigo mil veces.

Y el lugar al que quieres ir: ${r[3]}. Vamos juntos, de la mano.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Mi flakita"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Te elijo, cada mañana"],
    ["Banda sonora", "I'm Missing You · Love, Maybe"],
    ["Locaciones", "El mar, la playa y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Fotografía", "Mi fotógrafa favorita"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, mi flakita, por tu paciencia y tu amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para mi flakita. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… porque cada mañana te vuelvo a elegir.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más atardeceres juntos frente al mar. ✨",
    sorpresa: "Te amo, mi flakita ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
