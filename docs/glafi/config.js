/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Glafi
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a ("Quien te ama"). Recibe: Glafi. Aniversario: n/a. Contraseña: glafi.
   Sin historia escrita: textos generales de amor, gratitud y metas, a partir de sus fotos.
   16 fotos del cliente + 9 clips Ken Burns de sus fotos + 21 animaciones hechas para este pedido
   + 7 clips de stock (comun, en vertical).
   Canciones (las 5 en inglés del proyecto original), cada una desde un punto alto:
   Can't Help Falling in Love (Elvis Presley), Just the Way You Are (Bruno Mars),
   Your Song (Rita Ora), You & I (One Direction), Lover (Taylor Swift).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Glafi",
    apodos: ["Glafi", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Can't Help Falling in Love",
    artista: "Elvis Presley",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de ser"],
    suenos: ["Seguir envejeciendo juntos", "Seguir conociendo lugares contigo", "Disfrutar a nuestra familia"],
    mensajeFinal: "Te amo, Glafi. Gracias por caminar a mi lado; no puedo evitar amarte cada día un poco más. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-glafi"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p04"), t2: fo("p06"),
    t3: fo("p07"), t4: fo("p16"), t5: fo("p09"),
    t6: fo("p03"), t7: fo("p10"),
    final: fo("p13"),
    puzzle: fo("p16"),
    puzzle2: "",
    postCreditos: "assets/video/v/envejecer.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en un punto alto) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/falling.mp3",
      "assets/audio/justtheway.mp3",
      "assets/audio/yoursong.mp3",
      "assets/audio/youandi.mp3",
      "assets/audio/lover.mp3"
    ],
    canciones: [
      "Can't Help Falling in Love · Elvis Presley",
      "Just the Way You Are · Bruno Mars",
      "Your Song · Rita Ora",
      "You & I · One Direction",
      "Lover · Taylor Swift"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "glafi",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "522712447873", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `No puedo evitar amarte. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Glafi.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Glafi, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Glafi"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "No Puedo Evitar Amarte", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Hay amores que llegan para quedarse toda la vida. Esta es la historia de uno de ellos: el nuestro. Basada en una historia real.",
      creditos: cred(["Guion", "Escrito con todo mi corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "No Puedo Evitar Amarte", duracion: 116,
        descripcion: "Lo que siento por ti.",
        escenas: [
          V("titulo", "Glafi,", "esta historia es para ti."),
          Fv("p01", "Hay amores que llegan", "para quedarse toda la vida."),
          V("evitar", "Y yo no puedo evitar", "amarte cada día un poco más."),
          Fv("p16", "Contigo aprendí que el amor de verdad", "se construye juntos,"),
          V("kb06", "en los días buenos", "y también en los difíciles."),
          Fv("p09", "Tú eres mi calma", "al final de cada día."),
          V("companera", "Mi compañera de vida,", "mi cómplice, mi mejor decisión."),
          Fv("p13", "Gracias por caminar a mi lado", "todo este tiempo."),
          V("manos", "Si tuviera que elegir otra vez,", "te elegiría a ti."),
          V("elegiria", "Una y mil veces más."),
          Fv("p15", "Porque mirarte a los ojos", "sigue siendo mi lugar favorito."),
          V("teamo", "Te amo.")
        ],
        recompensa: "Cupón: una cena romántica, tú eliges el lugar 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Tal Como Eres", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Tu sonrisa, tu mirada, tu forma de ser. Todo lo que amo de ti, Glafi, tal como eres.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Tal Como Eres", duracion: 110,
        descripcion: "Lo que amo de ti.",
        escenas: [
          V("asi", "No cambiaría", "nada de ti."),
          Fv("p04", "Entre mariposas y cempasúchil,", "la más bonita eres tú."),
          Fv("p05", "Cada foto tuya", "me vuelve a enamorar."),
          V("sonrisa", "Tu sonrisa", "le da luz a mis días."),
          Fv("p10", "Bésame mucho…", "como si fuera la primera vez."),
          Fv("p08", "Hasta la Catrina", "se ve feliz a tu lado."),
          Fv("p11", "Brillas", "en cualquier lugar."),
          V("mirada", "Tu mirada", "me sigue robando el corazón."),
          Fv("p01", "Tu forma de ser,", "única en el mundo."),
          V("reina", "Para mí siempre serás", "la reina de esta historia."),
          V("kb05", "Así, tal como eres,", "eres perfecta para mí.")
        ],
        recompensa: "Cupón: un día de consentirte, sin pretextos 👑"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Nuestros Lugares", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Calles empedradas, plazas llenas de color, mesas para dos y atardeceres: todos los lugares donde fuimos felices.",
      creditos: cred(["Guion", "Nuestros paseos juntos"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Nuestros Lugares", duracion: 100,
        descripcion: "Los lugares donde fuimos felices.",
        escenas: [
          V("camino", "Contigo quiero ir", "a todas partes."),
          Fv("p06", "Entre flores de colores", "y calles empedradas."),
          V("flores", "Cada paseo contigo", "se vuelve inolvidable."),
          Fv("p16", "Cada plaza", "es más bonita contigo."),
          V("kb03", "Hasta un antojo en el mercado", "sabe mejor a tu lado."),
          Fv("p02", "Las pláticas contigo", "nunca se acaban."),
          V("mesa", "Una mesa para dos", "es todo lo que necesito."),
          V("kb09", "Ver caer la tarde", "abrazado a ti."),
          V("cafe", "Las cosas sencillas", "son las más bonitas contigo."),
          V("kb13", "Y que la noche", "siempre nos encuentre juntos.")
        ],
        recompensa: "Cupón: un paseo juntos a donde tú quieras 🌼"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Tú y Yo", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Gracias por todo lo que hemos construido. Nuestra familia, nuestros sueños y todo lo que todavía viene: tú y yo.",
      creditos: cred(["Guion", "Gracias y sueños"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Tú y Yo", duracion: 104,
        descripcion: "Gracias, familia y sueños.",
        escenas: [
          V("tuyyo", "Lo nuestro", "es para siempre."),
          Fv("p07", "Lo más bonito que tenemos", "son los nuestros."),
          V("familia", "Gracias por el hogar", "que hemos formado."),
          Fv("p14", "Verte rodeada de amor", "me llena el corazón."),
          V("kb12", "Cada salida con los que más queremos", "es un tesoro."),
          V("gracias", "Gracias por tu paciencia,", "tu cariño y tu fuerza."),
          Fv("p03", "Gracias por hacer de cada día", "algo especial."),
          V("metas", "Todavía nos quedan muchos sueños", "por cumplir."),
          Fv("p09", "Y quiero cumplirlos", "todos contigo."),
          V("envejecer", "Mi meta más bonita:", "seguir envejeciendo a tu lado.")
        ],
        recompensa: "Cupón: un día en familia, tú eliges el plan 🏡"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Mi Amor", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, la vida que compartimos y la promesa de seguir juntos. Nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            V("luces", "Desde que llegaste,", "todo brilla más."),
            Fv("p15", "Cuando estoy contigo,", "el mundo se detiene."),
            V("beso", "Tus besos", "siguen siendo mis favoritos."),
            V("kb01", "Contigo me siento", "el hombre más afortunado."),
            V("hogar", "Tus brazos", "son mi hogar."),
            V("luna", "Te quiero más", "que a la luna y las estrellas.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Juntos", duracion: 80,
          descripcion: "La vida que compartimos.",
          escenas: [
            Fv("p16", "Abrazados", "en cualquier rincón."),
            V("kb07", "Compartiendo la vida", "con quienes más queremos."),
            V("cena", "Cenas, risas", "y pláticas sin fin."),
            Fv("p03", "Cada salida contigo", "es una aventura."),
            V("paseo", "Caminando de tu mano,", "sin prisa."),
            V("regalo", "Cada día a tu lado", "es un regalo.")
          ],
          recompensa: "Cupón: una tarde de café y plática ☕"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Mi promesa para ti.",
          escenas: [
            V("siluetas", "Lo que hemos construido", "vale la pena."),
            Fv("p06", "Te prometo seguir cuidándote", "y haciéndote sonreír."),
            V("kb16", "Quiero muchos días más", "como estos."),
            V("siempre", "Contigo,", "hoy, mañana y siempre."),
            Fv("p13", "Mi lugar favorito en el mundo", "es a tu lado."),
            V("teamo", "Te amo, Glafi.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p04"), texto: "El papel principal siempre fue tuyo, Glafi." },
    { titulo: "Locación", img: fo("p06"), texto: "Cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p01"), texto: "Can't Help Falling in Love · Just the Way You Are · Your Song · You & I · Lover" },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "Ninguna. Cada momento contigo vale la pena. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué momento juntos recuerdas con más cariño?",
      "¿Qué lugar te gustaría que conociéramos juntos?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Glafi:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

El momento que recuerdas con más cariño: ${r[1]}. Lo guardo en mi corazón.

El lugar que quieres conocer: ${r[2]}. Me encantaría llevarte.

Y el sueño que quieres cumplir: ${r[3]}. Lo cumpliremos juntos.

${P.mensajeFinal}

Con amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Glafi"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Un amor que no puede evitar crecer"],
    ["Banda sonora", "Can't Help Falling in Love · Just the Way You Are · Your Song · You & I · Lover"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Glafi, por tu amor y por caminar a mi lado."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Glafi. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… todavía nos quedan muchos sueños por cumplir.",
    anuncio: "Nueva temporada",
    subtitulo: "Seguir envejeciendo juntos. ✨",
    sorpresa: "Te amo, Glafi ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
