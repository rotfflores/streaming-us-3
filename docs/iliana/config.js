/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Iliana
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: Nato (firma "Con amor Nato"). Recibe: Iliana. Aniversario: n/a. Contraseña: iliana.
   Historia del cliente, palabra por palabra, en la película 0 "Te Confieso".
   27 fotos del cliente (en orden) + 3 videos del cliente sin audio (billetes, baile, tirolesa)
   + 21 animaciones hechas para este pedido + 7 clips de stock (comun, en vertical).
   Canciones del cliente, cada una desde su clímax: Confieso (Kany García), Entre Tú y Yo (Tito Double P),
   Universo Paralelo (Nahuel Pennisi), Playas Marinas y una canción especial (audio de WhatsApp).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Nato",
    nombreB: "Iliana",
    apodos: ["Iliana", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Confieso",
    artista: "Kany García",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu mirada", "Tu forma de ser"],
    suenos: ["Estar juntos de nuevo", "Seguir creciendo y aprendiendo", "Vivir todo lo que aún nos queda"],
    mensajeFinal: "Te amo, Iliana. No me cansaré de decir que eres el amor de mi vida. Mi amor por ti no es perfecto, pero es sincero. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-iliana"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p11"), t2: fo("p18"),
    t3: fo("p27"), t4: fo("p17"), t5: fo("p03"),
    t6: fo("p09"), t7: fo("p15"),
    final: fo("p16"),
    puzzle: fo("p02"),
    puzzle2: "",
    postCreditos: "assets/video/v/navidad.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/confieso.mp3",
      "assets/audio/entre.mp3",
      "assets/audio/universo.mp3",
      "assets/audio/playas.mp3",
      "assets/audio/especial.mp3"
    ],
    canciones: [
      "Confieso · Kany García",
      "Entre Tú y Yo · Tito Double P",
      "Universo Paralelo · Nahuel Pennisi",
      "Playas Marinas",
      "Canción especial"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "iliana",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "524441261095", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Mi amor por ti no es perfecto, pero es sincero. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Iliana.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Iliana, con amor, Nato"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Iliana y Nato"], ...extra, ["Dirección", "Nato"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Te Confieso", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Las palabras de Nato para Iliana, tal como las escribió: un amor que no es perfecto, pero es sincero. Basada en una historia real.",
      creditos: cred(["Guion", "Nato, con todo su corazón"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Te Confieso", duracion: 112,
        descripcion: "Lo que Nato quiere decirte.",
        escenas: [
          V("titulo", "Me ha costado un poco saber", "romantizar nuestros momentos", "pero estoy aprendiendo..."),
          Fv("p01", "Y de este modo inmortalizar los felices y de amor", "que son muchos MAS! que los malos,"),
          V("felices", "y son los que estoy seguro", "mantienen fuerte nuestro sentimiento,"),
          Fv("p09", "si bien hemos pasado un tiempo de tropiezos y enseñanzas", "más por mi persona (la parte inmadura)"),
          V("florecera", "y gracias a que me los haz hecho reconocer,", "tengo la firme creencia", "de que lo nuestro florecerá."),
          Fv("p11", "Ya que aún nos queda mucho tiempo", "y cosas por vivir."),
          V("perdonar", "Son tiempos de amor y de compartir,", "pero sobre todo de perdonar…"),
          Fv("p18", "lamento el hecho de no poder tenerte a mi lado en estos momentos", "y lo respetaré si así es tu deseo"),
          V("navidad", "(el mío de Navidad", "es estar juntos de nuevo)."),
          V("cambia", "Pero todo cambia", "y no doy por perdido todo."),
          Fv("p16", "No me cansaré de decir", "que eres el amor de mi vida"),
          V("sincero", "Mi amor por ti sé que no es perfecto,", "pero es sincero."),
          V("teamo", "Te amo Iliana"),
          V("nato", "Con amor Nato")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Entre Tú y Yo", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Playas, carreteras, letreros y aventuras: todos los lugares donde fuimos felices, tú y yo.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Entre Tú y Yo", duracion: 120,
        descripcion: "Nuestras aventuras juntos.",
        escenas: [
          V("entre", "Entre tú y yo", "hay muchas historias bonitas."),
          Fv("p02", "Sol, arena", "y tu sonrisa a mi lado."),
          Fv("p03", "Cada viaje contigo", "se vuelve inolvidable."),
          V("viajes", "Contigo quiero ir", "a donde sea."),
          Fv("p10", "Hasta el final del camino,", "siempre juntos."),
          Fv("p11", "Bienvenidos a la aventura", "más bonita: la nuestra."),
          V("tirolesa", "Contigo me atrevo", "a todo."),
          Fv("p20", "Tú y yo,", "frente al mar."),
          Fv("p23", "Rodando juntos,", "sin prisa y sin miedo."),
          Fv("p26", "Eres mi compañera", "de aventuras favorita. ❤")
        ],
        recompensa: "Cupón: un viaje juntos a donde tú quieras ✈️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Universo Paralelo", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Todo lo que amo de ti, Iliana, y todo lo que te agradezco. En este y en cualquier universo.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Universo Paralelo", duracion: 104,
        descripcion: "Lo que amo de ti.",
        escenas: [
          V("universo", "En cualquier universo", "te elegiría a ti."),
          Fv("p18", "Tu mirada,", "que me calma."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("p16", "Tu forma de ser,", "única en el mundo."),
          Fv("p09", "Para mí,", "tú siempre te llevas el premio. 🏆"),
          Fv("p12", "Hasta disfrazados", "somos el mejor equipo."),
          Fv("p13", "Contigo, cualquier lugar", "se vuelve una fiesta."),
          V("gracias", "Gracias por enseñarme", "y por tenerme paciencia."),
          Fv("p15", "Gracias por cada momento", "que hemos vivido juntos."),
          V("cielo", "Te quiero más", "que a las estrellas. ✨")
        ],
        recompensa: "Cupón: una noche de película, tú eliges 🍿"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Playas Marinas", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "Lo que todavía nos queda por vivir: más playas, más atardeceres y más momentos juntos.",
      creditos: cred(["Guion", "Lo que aún nos queda por vivir"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Playas Marinas", duracion: 110,
        descripcion: "Lo que aún nos queda por vivir.",
        escenas: [
          V("mar", "Tú, yo", "y el mar."),
          Fv("p27", "Quiero volver a caminar contigo", "a la orilla del mar."),
          Fv("p05", "Seguir descubriendo", "lugares nuevos contigo."),
          Fv("p06", "Bajo el sol,", "siempre a tu lado."),
          Fv("p04", "Subir juntos", "cada cerro y cada camino."),
          V("baile", "Volver a bailar contigo", "toda la noche."),
          Fv("p24", "Volver a ver las luces", "de la feria contigo."),
          V("tiempo", "Aún nos queda mucho", "por vivir."),
          Fv("p02", "Y quiero vivirlo", "contigo, Iliana."),
          V("cuidar", "Quiero cuidarte", "toda la vida.")
        ],
        recompensa: "Cupón: un día de playa juntos 🏖️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Todavía Nos Queda Mucho", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, los momentos que hemos compartido y mi deseo de Navidad. Nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            Fv("p01", "Cuando te veo,", "el mundo se detiene."),
            V("siluetas", "Contigo aprendí", "lo que es amar de verdad."),
            Fv("p19", "Contigo hasta el ruido", "se vuelve canción."),
            V("aprendiendo", "Y sigo aprendiendo", "a quererte mejor."),
            Fv("p14", "No hay un solo día", "en que no piense en ti."),
            V("amorvida", "Eres el amor", "de mi vida.")
          ],
          recompensa: "Cupón: una sesión de fotos juntos 📷"
        },
        {
          titulo: "Momentos Compartidos", duracion: 80,
          descripcion: "Fiestas, risas y los nuestros.",
          escenas: [
            Fv("p08", "Las fiestas", "son mejores contigo."),
            Fv("p07", "Compartir la vida", "con los nuestros."),
            Fv("p21", "Las risas en la mesa,", "los momentos sencillos."),
            Fv("p22", "Cada celebración", "a tu lado."),
            Fv("p25", "Tú, siempre", "la más bonita del lugar."),
            V("manos", "Lo que hemos construido", "vale la pena.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Mi Deseo de Navidad", duracion: 80,
          descripcion: "Estar juntos de nuevo.",
          escenas: [
            V("dolares", "Dejamos nuestra huella", "en cada lugar."),
            Fv("p17", "Son tiempos de amor", "y de compartir."),
            V("navidad", "Mi deseo de Navidad", "es estar juntos de nuevo."),
            Fv("p15", "Todo cambia,", "y no doy por perdido lo nuestro."),
            Fv("p18", "Mi amor por ti es sincero", "y siempre lo será."),
            V("teamo", "Te amo, Iliana.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p18"), texto: "El papel principal siempre fue tuyo, Iliana." },
    { titulo: "Locación", img: fo("p11"), texto: "Cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p01"), texto: "Confieso · Entre Tú y Yo · Universo Paralelo · Playas Marinas · Canción especial" },
    { titulo: "Escenas eliminadas", img: fo("p12"), texto: "Ninguna. Los momentos felices son muchos más. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué momento juntos recuerdas con más cariño?",
      "¿Qué te gustaría que viviéramos juntos de nuevo?",
      "¿A qué lugar te gustaría ir algún día?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Para Iliana:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

El momento que recuerdas con más cariño: ${r[1]}. Lo guardo en mi corazón.

Lo que te gustaría volver a vivir: ${r[2]}. Ojalá podamos hacerlo juntos.

Y el lugar al que quieres ir: ${r[3]}. Me encantaría llevarte.

${P.mensajeFinal}

Con amor,
Nato`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Nato"],
    ["Protagonizada por", "Iliana"],
    ["Dirección", "Nato"],
    ["Guion", "Un amor que no es perfecto, pero es sincero"],
    ["Banda sonora", "Confieso · Entre Tú y Yo · Universo Paralelo · Playas Marinas · Canción especial"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Iliana, por enseñarme y por tu amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Iliana. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia no ha terminado… aún nos queda mucho tiempo y cosas por vivir.",
    anuncio: "Nueva temporada",
    subtitulo: "Mi deseo de Navidad: estar juntos de nuevo. ✨",
    sorpresa: "Te amo, Iliana ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
