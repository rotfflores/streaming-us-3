/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Brenda
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama", él). Recibe: Brenda. Aniversario: n/a. Contraseña: brenda.
   Sin historia escrita: textos generales de amor, gratitud y metas (sin fechas ni anécdotas inventadas).
   4 fotos del cliente (selfies de pareja) + 4 acercamientos + 4 clips con movimiento de esas fotos
   + 18 animaciones hechas para este pedido + 12 clips de stock (comun, en vertical).
   Canciones del cliente, cada una desde su clímax: Mi Razón de Ser, El Color de Tus Ojos (Banda MS),
   Desde Que Te Tengo (Carín León), Como en los Viejos Tiempos (Edén Muñoz), Necesito Encontrarte (Carín León).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Brenda",
    apodos: ["Brenda", "mi amor"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Donde estés tú",
    primeraCita: "",
    cancion: "Mi Razón de Ser",
    artista: "",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus ojos", "Tu forma de ser"],
    suenos: ["Seguir enamorándote como en los viejos tiempos", "Cuidarte toda la vida", "Llegar a viejitos juntos"],
    mensajeFinal: "Te amo, Brenda. Eres mi razón de ser, y desde que te tengo mi vida es mucho más bonita. Gracias por existir. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-brenda"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p01"), t1: fo("p03"), t2: fo("p02"),
    t3: fo("p04"), t4: fo("p05"), t5: fo("p07"),
    t6: fo("p06"), t7: fo("p08"),
    final: fo("p01"),
    puzzle: fo("p03"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/razon.mp3",
      "assets/audio/ojos.mp3",
      "assets/audio/tengo.mp3",
      "assets/audio/viejos.mp3",
      "assets/audio/encontrarte.mp3"
    ],
    canciones: [
      "Mi Razón de Ser",
      "El Color de Tus Ojos · Banda MS",
      "Desde Que Te Tengo · Carín León",
      "Como en los Viejos Tiempos · Edén Muñoz",
      "Necesito Encontrarte · Carín León"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "brenda",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "526624145482", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Eres mi razón de ser, y desde que te tengo todo es más bonito. ` +
              `4 películas y 1 serie de nuestra historia, para ti, Brenda.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Brenda, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", "Brenda y quien te ama"], ...extra, ["Dirección", "Quien te ama"]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Mi Razón de Ser", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "La historia de cómo una mujer se convirtió en el motivo de cada sonrisa, cada esfuerzo y cada sueño. Basada en una historia real.",
      creditos: cred(["Guion", "Todo lo que eres para mí"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Mi Razón de Ser", duracion: 130,
        descripcion: "Todo lo que eres para mí.",
        escenas: [
          V("titulo", "Brenda,", "esto es para ti."),
          Fv("p01", "Hay personas que llegan a tu vida", "y lo cambian todo."),
          V("razon", "Tú eres", "mi razón de ser."),
          V("kb1", "Eres el motivo", "de cada una de mis sonrisas,"),
          Fv("p05", "de cada esfuerzo", "y de cada sueño."),
          V("luces", "Contigo, hasta la noche", "más oscura se llena de luz."),
          Fv("p03", "Cuando estoy a tu lado,", "todo tiene sentido."),
          V("manos", "Tomar tu mano", "es sentirme en casa."),
          Fv("p07", "No necesito nada más", "que verte feliz."),
          V("siempre", "Eres mi razón de ser,", "hoy y siempre. ❤")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "El Color de Tus Ojos", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(1), top10: true,
      sinopsis: "Todo lo que me enamora de ti, Brenda: tu mirada, tu sonrisa y tu forma de ser.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "El Color de Tus Ojos", duracion: 104,
        descripcion: "Lo que me enamora de ti.",
        escenas: [
          V("ojos", "Lo que más amo", "de ti, Brenda."),
          Fv("p07", "Tu mirada,", "que me desarma por completo."),
          Fv("p03", "Tu sonrisa,", "que alegra cualquier día."),
          V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
          Fv("p06", "Tu forma de ser,", "tu cariño y tu ternura."),
          V("hermosa", "Eres hermosa", "por dentro y por fuera."),
          V("kb2", "Cada día que pasa", "me enamoras más."),
          Fv("p02", "Contigo a mi lado", "me siento orgulloso."),
          V("afortunado", "Contigo soy", "el hombre más afortunado.")
        ],
        recompensa: "Cupón: un masaje cuando tú quieras 💆‍♀️"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Desde Que Te Tengo", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(2), top10: true,
      sinopsis: "Desde que te tengo, mi vida es más bonita. Una película para darte las gracias.",
      creditos: cred(["Guion", "Gracias por existir"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Desde Que Te Tengo", duracion: 130,
        descripcion: "Gracias por existir.",
        escenas: [
          V("tengo", "Desde que te tengo,", "todo es diferente."),
          Fv("p02", "Mis días tienen más color", "y mis noches más paz."),
          V("paseo", "Caminar a tu lado", "es lo más bonito que tengo."),
          Fv("p06", "Gracias por tu paciencia,", "por tu apoyo y por tu amor."),
          V("gracias", "Gracias", "por existir."),
          V("kb3", "Gracias por cada abrazo", "y cada momento juntos."),
          Fv("p08", "Gracias por creer en mí", "y por quedarte a mi lado."),
          V("cena", "Contigo, cualquier momento", "se vuelve especial."),
          Fv("p04", "Eres la mejor parte", "de mi vida."),
          V("cielo", "Te quiero más", "que a las estrellas. ✨")
        ],
        recompensa: "Cupón: una cena, yo invito 🍽️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Como en los Viejos Tiempos", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(3), top10: true,
      sinopsis: "La promesa de enamorarte todos los días, como el primer día, y de seguir escribiendo juntos nuestra historia.",
      creditos: cred(["Guion", "Lo que quiero vivir contigo"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Como en los Viejos Tiempos", duracion: 150,
        descripcion: "Lo que quiero vivir contigo.",
        escenas: [
          V("viejos", "Quiero quererte", "como en los viejos tiempos."),
          Fv("p04", "Con la misma ilusión", "del primer día."),
          V("cafe", "Invitarte un café", "solo para verte sonreír."),
          V("enamorar", "Enamorarte", "todos los días."),
          Fv("p08", "Seguir conociendo el mundo", "contigo de la mano."),
          V("camino", "Contigo,", "a donde sea."),
          V("kb4", "Ver juntos", "todos los paisajes que nos faltan."),
          V("baile", "Bailar contigo", "nuestras canciones favoritas."),
          Fv("p01", "Y nunca dejar", "de elegirnos."),
          V("viejitos", "Hasta llegar a viejitos,", "juntos. 👵🏼👴🏻")
        ],
        recompensa: "Cupón: un día solo para nosotros dos 💑"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Siempre Tú", anio: 2026, clasificacion: "TP",
      imagen: F.t4, ...son(4), top10: true,
      sinopsis: "Lo que siento por ti, lo que te agradezco y lo que sueño contigo. Nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Lo Que Siento", duracion: 80,
          descripcion: "Lo que provocas en mí.",
          escenas: [
            Fv("p05", "Cuando te veo,", "el mundo se detiene."),
            V("siluetas", "Contigo aprendí", "lo que es amar de verdad."),
            Fv("p03", "Me haces sentir", "en paz."),
            V("luces", "Tú iluminas", "mi vida."),
            Fv("p07", "No hay un solo día", "en que no piense en ti."),
            V("selfie", "Cada foto contigo", "es un tesoro para mí. 📸")
          ],
          recompensa: "Cupón: una sesión de fotos juntos 📷"
        },
        {
          titulo: "Contigo Todo", duracion: 80,
          descripcion: "Juntos en todo.",
          escenas: [
            Fv("p02", "En los días buenos,", "siempre juntos."),
            V("manos", "En los días difíciles,", "de la mano."),
            Fv("p06", "Tú eres mi equipo", "y mi complemento."),
            V("cuidar", "Quiero cuidarte", "toda la vida."),
            Fv("p04", "Y construir contigo", "todos nuestros sueños."),
            V("campo", "Porque mi lugar favorito", "es a tu lado.")
          ],
          recompensa: "Cupón: un abrazo largo, sin prisa 🤗"
        },
        {
          titulo: "Para Siempre", duracion: 80,
          descripcion: "Hoy, mañana y siempre.",
          escenas: [
            Fv("p01", "Hoy, mañana", "y siempre:"),
            V("siempre", "siempre", "tú."),
            Fv("p08", "Gracias por ser", "como eres."),
            V("beso", "Quiero caminar contigo", "todo lo que nos quede de vida."),
            Fv("p05", "Tú y yo,", "para siempre."),
            V("teamo", "Te amo, Brenda.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p07"), texto: "El papel principal siempre fue tuyo, Brenda." },
    { titulo: "Locación", img: fo("p04"), texto: "Cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p01"), texto: "Mi Razón de Ser · El Color de Tus Ojos · Desde Que Te Tengo · Como en los Viejos Tiempos · Necesito Encontrarte" },
    { titulo: "Escenas eliminadas", img: fo("p03"), texto: "Ninguna. Cada foto contigo es mi escena favorita. ✨" }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: `Después de 4 películas y 1 serie, la historia sigue. En este final, tú escribes el siguiente capítulo.`,
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Qué es lo que más te gusta de nosotros?",
      "¿Qué sueño te gustaría que cumpliéramos juntos?",
      "¿A qué lugar te gustaría que fuéramos juntos?",
      "Escribe algo que nunca me hayas dicho."
    ],
    carta: (r) =>
`Para Brenda:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo que más te gusta de nosotros: ${r[1]}. Prometo cuidarlo siempre.

El sueño que quieres cumplir: ${r[2]}. Lo vamos a lograr juntos.

Y el lugar al que quieres ir: ${r[3]}. Vamos juntos, de la mano.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Brenda"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Todo lo que eres para mí"],
    ["Banda sonora", "Mi Razón de Ser · El Color de Tus Ojos · Desde Que Te Tengo · Como en los Viejos Tiempos · Necesito Encontrarte"],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "El color de tus ojos"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Brenda, por tu paciencia y tu amor."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Brenda. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… porque cada día te vuelvo a elegir.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: más momentos juntos, como en los viejos tiempos. ✨",
    sorpresa: "Te amo, Brenda ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
