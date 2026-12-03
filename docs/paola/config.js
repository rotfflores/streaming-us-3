/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Paola
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama"). Recibe: Paola. Aniversario: n/a. Contraseña: paola.
   Historia del cliente: tal cual en la película 0 (le pidió matrimonio en unas cabañas).
   15 fotos del cliente (assets/fotos/v; 5 son dibujos de la pareja) + 1 video (manejando, sin audio)
   + 16 animaciones hechas para este pedido + 8 clips de stock verticales.
   Canciones del cliente, cada una desde su clímax: El Amor de Mi Vida, Desde Que Te Tengo,
   Cuidaré de Ti, Entre Beso y Beso, Ahí Estabas Tú.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Paola",
    apodos: ["mi amor", "el amor de mi vida"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Las cabañas",
    primeraCita: "",
    cancion: "El Amor de Mi Vida",
    artista: "",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de amarme", "La paz que me das"],
    suenos: ["Envejecer a tu lado", "Construir muchos más recuerdos juntos", "Amarte toda la vida"],
    mensajeFinal: "Te amo con todo mi corazón, eres el amor de mi vida y mi único deseo es poder envejecer a tu lado. ❤"
  };
  P.anioInicio = 2025;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-paola"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p11"), t1: fo("p09"), t2: fo("p14"),
    t3: fo("p04"), t4: fo("p02"), t5: fo("p15"),
    t6: fo("p13"), t7: fo("p05"),
    final: fo("p02"),
    puzzle: fo("p11"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/amor-de-mi-vida.mp3",
      "assets/audio/desde-que-te-tengo.mp3",
      "assets/audio/cuidare-de-ti.mp3",
      "assets/audio/entre-beso-y-beso.mp3",
      "assets/audio/ahi-estabas-tu.mp3"
    ],
    canciones: [
      "El Amor de Mi Vida",
      "Desde Que Te Tengo · Carín León",
      "Cuidaré de Ti · Horacio Palencia",
      "Entre Beso y Beso · La Arrolladora Banda El Limón",
      "Ahí Estabas Tú · Carín León"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "paola",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "524771083475", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Eres lo mejor que me ha pasado en la vida. ` +
              `4 películas y 1 serie de nuestra historia, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Paola, el amor de mi vida"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y quien te ama`], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Eres el Amor de Mi Vida", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Lo mejor que me ha pasado en la vida, contado palabra por palabra. Basada en una historia real.",
      creditos: cred(["Guion", "Nuestra historia, palabra por palabra"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Eres el Amor de Mi Vida", duracion: 150,
        descripcion: "Lo que siento por ti, en mis propias palabras.",
        escenas: [
          V("titulo", "Paola,", "quiero que sepas que eres lo mejor", "que me ha pasado en la vida."),
          Fv("p11", "Todo este tiempo que llevamos juntos", "no lo cambiaría absolutamente por nada,"),
          V("afortunado", "porque cada día a tu lado me hace sentir", "la persona más afortunada del mundo."),
          Fv("p14", "Todavía recuerdo aquel momento en esas cabañas,", "cuando te pedí que fueras mi esposa;"),
          V("anillo", "desde ese instante supe", "que te iba a amar para toda la vida."),
          Fv("p04", "Nunca imaginé que dar ese paso", "y compartir mi camino contigo"),
          V("paz", "pudiera llegar a ser algo tan lindo,", "tan real y tan lleno de paz."),
          Fv("p09", "Sentirme correspondido por ti", "es mi mayor regalo."),
          Fv("p02", "Te amo con todo mi corazón,", "eres el amor de mi vida"),
          V("envejecer", "y mi único deseo es poder envejecer a tu lado,", "construyendo muchos más recuerdos juntos. ❤")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Aquellas Cabañas", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(1), top10: true,
      sinopsis: "El momento en que te pedí que fueras mi esposa, y supe que te iba a amar toda la vida.",
      creditos: cred(["Guion", "El día que te pedí ser mi esposa"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Aquellas Cabañas", duracion: 116,
        descripcion: "El instante que cambió nuestras vidas.",
        escenas: [
          V("cabana", "Aquellas cabañas…", "donde todo cambió."),
          Fv("p14", "Pétalos, velas", "y un corazón para ti."),
          V("anillo", "Ahí te pedí", "que fueras mi esposa."),
          Fv("p05", "Y desde ese instante", "supe que era para toda la vida."),
          V("todalavida", "Te voy a amar", "para toda la vida."),
          Fv("p12", "Cada detalle", "lo preparo pensando en ti."),
          V("atardecer", "Lo que me resta de vida", "se me hace poco para amarte."),
          Fv("p09", "Tú, con flores en el cabello,", "la más bonita."),
          V("n54", "Dar ese paso contigo", "fue la mejor decisión."),
          Fv("p13", "Tú y yo,", "para siempre. 💍")
        ],
        recompensa: "Cupón: una escapada romántica juntos 🏡"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Envejecer a Tu Lado", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(2), top10: true,
      sinopsis: "Mi único deseo es poder envejecer a tu lado, construyendo muchos más recuerdos juntos.",
      creditos: cred(["Guion", "Nuestros sueños"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Envejecer a Tu Lado", duracion: 104,
        descripcion: "Todo lo que sueño vivir contigo.",
        escenas: [
          V("envejecer", "Mi único deseo", "es poder envejecer a tu lado."),
          Fv("p04", "Quiero despertar contigo", "cada día de mi vida."),
          V("camino", "Compartir mi camino contigo,", "paso a paso."),
          Fv("p01", "Cuidaré de ti", "y de nuestro amor."),
          V("n73", "Caminar de tu mano", "por muchos años más."),
          Fv("p03", "Construyendo recuerdos", "con los que más queremos."),
          V("recuerdos", "Muchos recuerdos más,", "juntos."),
          V("playa", "Ver contigo", "todos los atardeceres."),
          Fv("p06", "Hasta que seamos viejitos,", "tú y yo."),
          Fv("p10", "Y que tu sonrisa", "me acompañe siempre. ❤")
        ],
        recompensa: "Cupón: un día entero para consentirte 😊"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Entre Beso y Beso", anio: 2026, clasificacion: "TP",
      imagen: F.t5, ...son(3), top10: true,
      sinopsis: "Entre beso y beso, decirte que te amo. Todo lo que me encanta de ti.",
      creditos: cred(["Guion", "Cada beso tuyo"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Entre Beso y Beso", duracion: 110,
        descripcion: "Lo que me encanta de ti.",
        escenas: [
          V("corazon", "Te amo con todo", "mi corazón."),
          Fv("p08", "Entre beso y beso,", "decirte que te amo."),
          V("esc03", "Cada momento contigo", "es especial."),
          Fv("p15", "Tus risas", "son mi lugar favorito."),
          V("manejando", "En cada camino,", "contigo a mi lado."),
          V("esc08", "Contigo todo se siente", "bonito."),
          Fv("p07", "Tú y yo,", "dibujados juntos."),
          V("nadacambiaria", "No cambiaría", "nada de lo nuestro."),
          V("olas", "Contigo hasta un día cualquiera", "se vuelve especial."),
          Fv("p12", "Siempre habrá un detalle", "para ti. 🌹")
        ],
        recompensa: "Cupón: un beso donde y cuando tú quieras 💋"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Y Ahí Estabas Tú", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Lo mejor que me ha pasado en la vida: nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Mejor Que Me Ha Pasado", duracion: 70,
          descripcion: "Y ahí estabas tú.",
          escenas: [
            V("amorvida", "Y ahí estabas tú,", "lo mejor que me ha pasado."),
            Fv("p02", "Contigo a mi lado", "todo tiene sentido."),
            Fv("p04", "Tú y yo,", "en cada aventura."),
            V("titulo", "Me das paz", "como nadie."),
            Fv("p09", "Eres lo mejor", "de mi vida. 🌻")
          ],
          recompensa: "Cupón: una cena, yo invito 🍽️"
        },
        {
          titulo: "Siempre Conectados", duracion: 70,
          descripcion: "Cerca o lejos, siempre tú.",
          escenas: [
            Fv("p10", "Aunque sea por videollamada,", "tu sonrisa me alegra el día."),
            Fv("p05", "Y ese corazón con tus manos", "es todo para mí."),
            V("gracias", "Gracias", "por cada día a tu lado."),
            Fv("p03", "Momentos sencillos", "que valen oro."),
            Fv("p15", "Contigo, hasta lo cotidiano", "es especial.")
          ],
          recompensa: "Cupón: una película juntos, tú eliges 🍿"
        },
        {
          titulo: "Para Toda la Vida", duracion: 72,
          descripcion: "El capítulo que estamos escribiendo.",
          escenas: [
            Fv("p14", "Desde aquellas cabañas,", "mi vida es tuya."),
            V("regalo", "Sentirme correspondido", "es mi mayor regalo."),
            Fv("p01", "Tú y yo", "para siempre."),
            Fv("p06", "Construyendo muchos más", "recuerdos juntos."),
            V("teamo", "Te amo, Paola.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p09"), texto: "El papel principal siempre fue tuyo: el amor de mi vida." },
    { titulo: "Locación", img: fo("p14"), texto: "Aquellas cabañas donde te pedí que fueras mi esposa… y todos los lugares donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p11"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p04"), texto: "Ninguna. Todo este tiempo juntos no lo cambiaría absolutamente por nada. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué recuerdas de aquel momento en las cabañas?",
      "¿Qué momento nuestro te gustaría volver a vivir?",
      "¿Qué recuerdo te gustaría que construyéramos juntos?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Paola:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

De aquel momento en las cabañas recuerdas: ${r[1]}. Yo lo recuerdo todo, porque desde ese instante supe que te iba a amar para toda la vida.

Lo que te gustaría volver a vivir: ${r[2]}. Lo viviría contigo mil veces.

Y el recuerdo que quieres construir: ${r[3]}. Cuenta conmigo.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Paola"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Lo mejor que me ha pasado en la vida"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Aquellas cabañas y todos los lugares donde fuimos felices"],
    ["Efectos especiales", "Cada beso tuyo"],
    ["Fotografía", "Tu sonrisa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Paola, por corresponderme. Es mi mayor regalo."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Paola. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… para toda la vida.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: envejecer juntos, construyendo muchos más recuerdos. ✨",
    sorpresa: "Te amo, Paola ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
