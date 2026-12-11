/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Verónica
   Paquete Nuestra Temporada ($149): 8 películas, 2 series (3 episodios c/u) y 3 juegos
   como retos (Trivia, Código secreto, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: Verónica. Aniversario: n/a. Contraseña: verónica.
   Historia: n/a; el contenido sale de sus fotos (la pareja, la familia con sus dos niñas,
   paseos, fiestas, Navidad) y de sentimientos, agradecimientos y metas, sin inventar fechas,
   lugares ni nombres.
   Canciones del cliente, cada una desde su clímax: Algo Más y Me Muero (La 5ª Estación),
   Sirena (Sin Bandera), Vivo (Fobia), A Todos los Rumberos (Ángeles Azules, Panteón Rococó,
   Santana), Siguiendo la Luna (Fabulosos Cadillacs), Ciega, Sordomuda (Shakira),
   Fuerte No Soy (Intocable), La Dosis Perfecta (Panteón Rococó), De Música Ligera (Soda Stereo).
   30 fotos del cliente (assets/fotos/v = foto completa sobre fondo difuminado)
   + 24 animaciones hechas para este pedido.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Verónica",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "",
    primeraCita: "",
    cancion: "Algo Más",
    artista: "La 5ª Estación",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de cuidar a nuestra familia", "Tu alegría"],
    suenos: ["Seguir creciendo juntos", "Ver crecer a nuestras niñas", "Muchas aventuras más en familia"],
    mensajeFinal: "Para mí eres algo más: eres mi compañera, mi familia y mi hogar. Te amo, Verónica. ❤️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-veronica"),
    perfilPareja: fo("perfil-pareja"),
    t0: fo("p16"), t1: fo("p01"), t2: fo("p03"), t3: fo("p10"),
    t4: fo("p28"), t5: fo("p05"), t6: fo("p25"), t7: fo("p29"),
    final: fo("p15"),
    puzzle: fo("p02"),
    puzzle2: "",
    postCreditos: "assets/video/v/tiempo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    algo:    { musica: A("algo-mas"),      cancion: "Algo Más · La 5ª Estación" },
    algo2:   { musica: A("algo-mas-2"),    cancion: "Algo Más · La 5ª Estación" },
    muero:   { musica: A("me-muero"),      cancion: "Me Muero · La 5ª Estación" },
    sirena:  { musica: A("sirena"),        cancion: "Sirena · Sin Bandera" },
    sirena2: { musica: A("sirena-2"),      cancion: "Sirena · Sin Bandera" },
    vivo:    { musica: A("vivo"),          cancion: "Vivo · Fobia" },
    rumba:   { musica: A("rumberos"),      cancion: "A Todos los Rumberos · Los Ángeles Azules, Panteón Rococó y Carlos Santana" },
    rumba2:  { musica: A("rumberos-2"),    cancion: "A Todos los Rumberos · Los Ángeles Azules, Panteón Rococó y Carlos Santana" },
    luna:    { musica: A("luna"),          cancion: "Siguiendo la Luna · Los Fabulosos Cadillacs" },
    ciega:   { musica: A("ciega"),         cancion: "Ciega, Sordomuda · Shakira" },
    fuerte:  { musica: A("fuerte"),        cancion: "Fuerte No Soy · Intocable" },
    dosis:   { musica: A("dosis"),         cancion: "La Dosis Perfecta · Panteón Rococó" },
    dosis2:  { musica: A("dosis-2"),       cancion: "La Dosis Perfecta · Panteón Rococó" },
    ligera:  { musica: A("musica-ligera"), cancion: "De Música Ligera · Soda Stereo" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.algo.musica, T.muero.musica, T.sirena.musica, T.vivo.musica, T.rumba.musica, T.luna.musica],
    canciones: [T.algo.cancion, T.muero.cancion, T.sirena.cancion, T.vivo.cancion, "A Todos los Rumberos · Los Ángeles Azules", T.luna.cancion, T.ciega.cancion, T.fuerte.cancion, T.dosis.cancion, T.ligera.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "verónica",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "527716978825", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor y familia",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Para mí eres algo más. ` +
              `8 películas y 2 series de nuestra historia y de nuestra familia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `8 películas y 2 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Verónica, con amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Verónica"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 4,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Algo Más", T.algo, fo("p16"),
      "Una carta para Verónica: todo lo que siento cuando la miro, contado como una película.",
      "Todo lo que siento por ti, en una sola película.", [
        V("titulo", "Verónica:", "esta película es para ti."),
        Fv("p01", "Quise juntar nuestras fotos", "para decirte lo que a veces no me sale en palabras."),
        V("algomas", "Para mí no eres una más:", "eres algo más."),
        Fv("p16", "Desde que estás en mi vida,", "todo tiene otro color."),
        Fv("p02", "Hasta el ajolote lo sabe:", "te amo. 💋"),
        Fv("p24", "Contigo hasta las caras chistosas", "se vuelven recuerdos bonitos."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("p21", "Me encanta cómo me miras", "y cómo me haces sentir."),
        Fv("p28", "Contigo cualquier día", "se vuelve especial."),
        V("teamo", "Te amo, Verónica.", "Con todo lo que soy.")
      ], {
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que eres para mí",
          pregunta: "Según esta película, ¿qué eres para mí?",
          opciones: ["Algo más", "Una casualidad", "Una más"], correcta: 0,
          ok: "¡Algo más! Mucho más de lo que las palabras alcanzan a decir. ❤️"
        },
        recompensa: "Cupón: una cita solo tú y yo, yo la planeo 💖"
      }),

    peli(1, "Me Muero por Ti", T.muero, fo("p01"),
      "Selfies, abrazos y miradas. Una película sobre las ganas de estar siempre cerca de ti.",
      "Me muero por estar contigo.", [
        V("beso", "Un beso tuyo", "y todo está bien."),
        Fv("p17", "Me muero por tenerte cerca", "a cada rato."),
        Fv("p19", "Por tus abrazos", "y tu forma de mirarme."),
        Fv("p26", "De día o de noche,", "contigo siempre es buen momento."),
        Fv("p29", "Cada foto juntos", "guarda un pedacito de nosotros."),
        Fv("p25", "Tus risas", "me alegran la vida."),
        V("loco", "Me tienes", "loco por ti."),
        Fv("p27", "Bajo el sol,", "siempre a tu lado."),
        Fv("p01", "Mi lugar favorito", "es junto a ti."),
        V("cuidar", "Quiero cuidarte", "toda la vida.")
      ], { max: 136, recompensa: "Cupón: un día entero de abrazos, sin prisa 🤗" }),

    peli(2, "Mi Sirena", T.sirena, fo("p03"),
      "Una película dedicada solo a ella: a su belleza, a su alegría y a todo lo que la hace única.",
      "Todo lo que admiro de ti.", [
        V("sirena", "Eres mi sirena:", "me tienes encantado."),
        Fv("p21", "Esta película", "es solo para ti."),
        Fv("p03", "La más bonita", "de cualquier lugar."),
        Fv("p15", "Tus ojos,", "tu sonrisa, tu mirada."),
        Fv("p27", "Tu forma de ser,", "tan tuya y tan bonita."),
        Fv("p11", "Entre mil luces,", "tú brillas más."),
        Fv("p16", "Tu alegría", "llena la casa."),
        Fv("p25", "Eres la mejor compañera", "que la vida me pudo dar."),
        V("cielo", "Te quiero más", "que a las estrellas."),
        Fv("p28", "Eres y serás", "mi persona favorita. ❤️")
      ], { max: 120, recompensa: "Cupón: un día de consentirte, tú mandas 👑" }),

    peli(3, "Nuestra Familia", T.vivo, fo("p10"),
      "Lo más bonito que hemos construido juntos: nuestra familia y nuestras dos niñas.",
      "Nuestra familia es mi mayor tesoro.", [
        V("familia", "Nuestra familia", "es mi mayor tesoro."),
        Fv("p04", "Tú, yo", "y nuestras niñas."),
        Fv("p05", "Verlas crecer a tu lado", "es un regalo."),
        Fv("p06", "Cada logro de ellas", "también es tuyo."),
        V("ninas", "Lo más bonito", "que hemos construido."),
        Fv("p07", "Los paseos", "son mejores en familia."),
        Fv("p08", "Contigo aprendí", "que el amor también se cuida en lo pequeño."),
        Fv("p09", "Las risas en la mesa,", "los momentos sencillos."),
        Fv("p10", "Gracias por hacer de nuestra casa", "un hogar."),
        Fv("p13", "Con ustedes,", "me siento vivo. ❤️")
      ], {
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: mi mayor tesoro",
          pregunta: "Escribe la palabra secreta: ¿cuál es mi mayor tesoro?",
          placeholder: "Escribe la palabra", respuestas: ["familia", "nuestra familia", "mi familia"],
          pista: "Está en el título de esta película.",
          ok: "¡Nuestra familia! Lo más valioso que tengo. 🏡"
        },
        recompensa: "Cupón: un paseo en familia, tú eliges a dónde 🌳"
      }),

    peli(4, "A Todos los Rumberos", T.rumba, fo("p22"),
      "Disfraces, comidas, fiestas y celebraciones. Contigo la vida es una fiesta.",
      "Contigo la vida es una fiesta.", [
        V("fiesta", "Contigo la vida", "es una fiesta."),
        Fv("p22", "Hasta disfrazados", "hacemos el mejor equipo. 😄"),
        Fv("p17", "Las fiestas", "son mejores contigo."),
        Fv("p09", "Comidas, pláticas", "y risas sin fin."),
        Fv("p25", "Cualquier mesa", "se vuelve celebración a tu lado."),
        Fv("p30", "Gorritos navideños", "y sonrisas enormes."),
        Fv("p02", "Un beso en la kiss cam", "y todos se enteran. 💋"),
        V("loco", "Contigo nunca falta", "la alegría."),
        Fv("p20", "Celebrar en familia", "es lo mejor."),
        Fv("p24", "Que nunca se acaben", "nuestras fiestas, mi amor.")
      ], { max: 116, recompensa: "Cupón: una noche de baile, solo tú y yo 💃" }),

    peli(5, "Siguiendo la Luna", T.luna, fo("p11"),
      "Noches de luces, paseos y salidas. Cualquier lugar se vuelve aventura si vamos juntos.",
      "Cualquier lugar contigo es aventura.", [
        V("luna", "Siguiendo la luna,", "siempre contigo."),
        Fv("p03", "Las noches más bonitas", "son a tu lado."),
        Fv("p11", "Un túnel de luces", "y tú, brillando más."),
        Fv("p19", "Salir contigo", "es mi plan favorito."),
        Fv("p26", "Aunque sea de noche,", "contigo todo se ilumina."),
        V("viajes", "Contigo,", "a donde sea."),
        Fv("p13", "Cascadas, caminos", "y aventuras."),
        Fv("p12", "Subir cerros", "y descubrir lugares juntos."),
        Fv("p27", "Bajo el sol o bajo la luna,", "contigo."),
        V("cielo", "Que nunca se acaben", "nuestras salidas.")
      ], { max: 116, recompensa: "Cupón: una salida de noche, tú eliges el lugar 🌙" }),

    peli(6, "Loco por Ti", T.ciega, fo("p24"),
      "Las locuras, los juegos y las risas de un amor que no se cansa de divertirse.",
      "Lo divertido de tenernos.", [
        V("loco", "Me tienes", "loco por ti."),
        Fv("p24", "Contigo me río", "como nadie."),
        Fv("p22", "Tú de mimo,", "yo de gnomo: el mejor equipo."),
        Fv("p30", "Con gorritos", "o sin ellos."),
        Fv("p25", "Tus ocurrencias", "me alegran el día."),
        V("beso", "Y tus besos,", "mi debilidad."),
        Fv("p02", "Hasta en la kiss cam", "se nota lo que siento."),
        Fv("p16", "Contigo todo", "es más divertido."),
        Fv("p01", "Loco por ti", "hoy y siempre."),
        V("teamo", "Te amo,", "Verónica.")
      ], { max: 112, recompensa: "Cupón: una tarde de risas, tú eliges la película 🍿" }),

    peli(7, "Gracias", T.fuerte, fo("p15"),
      "Todo lo que te agradezco, Verónica: lo grande, lo pequeño y lo de todos los días.",
      "Todo lo que quiero agradecerte.", [
        V("gracias", "Gracias", "por todo, Verónica."),
        Fv("p15", "Gracias por llegar a mi vida", "y quedarte."),
        Fv("p04", "Gracias por cuidar", "a nuestra familia con tanto amor."),
        Fv("p18", "Gracias por las aventuras", "y por cada paseo."),
        V("fuerte", "Fuerte no soy sin ti:", "contigo soy más fuerte."),
        Fv("p07", "Gracias por tu paciencia", "y por tu alegría."),
        Fv("p21", "Gracias por tomar mi mano", "en los días buenos y en los difíciles."),
        Fv("p29", "Gracias por creer en mí", "y por quererme como soy."),
        V("cuidar", "Quiero cuidarte", "como tú me cuidas."),
        V("firma", "Gracias por existir.", "Te amo.")
      ], {
        max: 120,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida,",
            "formamos una familia,",
            "contigo soy más fuerte",
            "y para mí siempre serás algo más. ❤️"
          ],
          ok: "¡Historia completa! Así lo siento, Verónica."
        },
        recompensa: "Cupón: un desayuno preparado por mí ☕"
      }),

    /* =================== SERIES =================== */
    {
      num: 8, tipo: "serie", titulo: "Aventuras en Familia", anio: 2026, clasificacion: "TP",
      imagen: fo("p07"), ...T.dosis, top10: false,
      sinopsis: "Paseos, comidas y Navidades: la vida en familia, en tres episodios.",
      creditos: cred(["Reparto", "Nuestra familia"], ["Banda sonora", "La Dosis Perfecta · A Todos los Rumberos"]),
      episodios: [
        ep("De Paseo", T.dosis, "Bosques, cascadas y caminos.", [
          Fv("p07", "Salir en familia", "es nuestra dosis perfecta."),
          Fv("p08", "Un parque,", "una banca y ustedes."),
          Fv("p12", "Subir cerros", "con nuestras niñas."),
          Fv("p13", "Cascadas", "y sonrisas."),
          Fv("p18", "Gorras, sol", "y muchas risas."),
          Fv("p23", "Que nunca nos falten", "los paseos.")
        ], "Cupón: un día de campo en familia 🧺"),
        ep("Mesa y Risas", T.dosis2, "Lo bonito de lo cotidiano.", [
          Fv("p09", "Las comidas juntos,", "lo mejor del día."),
          Fv("p10", "Descubrir lugares nuevos", "los cuatro."),
          Fv("p14", "Días de alberca", "y de toallas."),
          Fv("p05", "Cada evento de la escuela,", "juntos."),
          V("ninas", "Lo más bonito", "que hemos construido."),
          Fv("p04", "Gracias por esta familia,", "Verónica.")
        ], "Cupón: tu comida favorita, yo invito 🍽️"),
        ep("Navidad en Familia", T.rumba2, "Luces, árboles y abrazos.", [
          V("navidad", "Cada Navidad", "es mejor en familia."),
          Fv("p20", "Árboles gigantes", "y abrazos apretados."),
          Fv("p30", "Gorritos", "y sonrisas."),
          Fv("p11", "Luces de colores", "y tú a mi lado."),
          Fv("p06", "Que sigamos celebrando", "cada momento juntos."),
          V("familia", "Ustedes son", "mi mejor regalo.")
        ], "Cupón: armar juntos el árbol y ver una película navideña 🎄")
      ]
    },
    {
      num: 9, tipo: "serie", titulo: "Tú y Yo, Siempre", anio: 2026, clasificacion: "TP",
      imagen: fo("p29"), ...T.ligera, top10: false,
      sinopsis: "Nuestra canción, lo que soñamos y lo que viene. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "De Música Ligera · Sirena · Algo Más"]),
      episodios: [
        ep("Nuestra Canción", T.ligera, "Contigo todo suena mejor.", [
          V("musica", "Contigo", "todo suena mejor."),
          Fv("p19", "Tú y yo,", "al mismo ritmo."),
          Fv("p26", "Las noches", "que no se olvidan."),
          Fv("p28", "Tu cabeza en mi hombro,", "mi lugar favorito."),
          Fv("p29", "Lo nuestro", "nunca pasa de moda."),
          Fv("p16", "Y mi corazón", "late por ti.")
        ], "Cupón: una noche de canciones, tú eliges la lista 🎶"),
        ep("Lo Que Viene", T.sirena2, "Todo lo que soñamos juntos.", [
          V("metas", "Todo lo que", "soñamos juntos."),
          Fv("p27", "Más paseos,", "más sol, más risas."),
          V("viajes", "Viajes nuevos", "y lugares por conocer."),
          Fv("p03", "Más noches elegantes", "a tu lado."),
          Fv("p05", "Ver crecer a nuestras niñas,", "juntos."),
          V("tiempo", "Lo mejor", "está por venir.")
        ], "Cupón: escribir juntos nuestra lista de sueños 📝"),
        ep("Para Siempre", T.algo2, "El final de esta serie y el principio de lo que sigue.", [
          Fv("p01", "Tú y yo,", "siempre."),
          V("cuidar", "Quiero cuidarte", "toda la vida."),
          Fv("p21", "Lo que construimos", "paso a paso."),
          Fv("p02", "Las ganas", "de seguir juntos."),
          V("teamo", "Te amo,", "Verónica."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Verónica." },
    { titulo: "Reparto", img: fo("p05"), texto: "Nuestra familia: el mejor elenco que existe." },
    { titulo: "Locaciones", img: fo("p13"), texto: "Parques, cascadas, cerros, fiestas y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: fo("p19"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p22"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 8 películas y 2 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nosotros?",
      "¿Qué te gustaría que viviéramos juntos en familia este año?",
      "¿A dónde te gustaría que fuera nuestra próxima salida?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Verónica:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nosotros: ${r[1]}. A mí también.

Lo que quieres que vivamos en familia: ${r[2]}. Trato hecho.
Y nuestra próxima salida: ${r[3]}. Ahí nos vemos.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Verónica"],
    ["Reparto", "Nuestra familia"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Escrito con todo el corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Verónica, por cuidar de nuestra familia y de mí."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Verónica. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Verónica… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más paseos, más fiestas y más nosotros.",
    sorpresa: "Para mí siempre serás algo más. ❤️"
  };

  // Paquete de $149: los 3 juegos van como retos (Trivia, Código secreto, Ordena); sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
