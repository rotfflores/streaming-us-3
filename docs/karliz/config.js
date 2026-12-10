/* ===== BLOQUEO POR PAGO PENDIENTE (2026-12-10). Para desbloquear: borrar este bloque y subir ?v= en los HTML ===== */
window.PAGO_PENDIENTE = true;
if (window.PAGO_PENDIENTE) {
  (function () {
    var pintar = function () {
      document.title = "Contenido bloqueado";
      document.body.innerHTML = '<div style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:2rem;text-align:center;background:#141414;color:#fff;font:18px/1.5 system-ui,sans-serif"><div style="font-size:3rem">🔒</div><h1 style="margin:0;font-size:1.6rem">Contenido bloqueado</h1><p style="margin:0;color:#bbb;max-width:28rem">Este contenido estará disponible hasta que se realice el pago.</p></div>';
    };
    if (document.body) pintar(); else document.addEventListener("DOMContentLoaded", pintar);
    Object.defineProperty(window, "TDN", { configurable: false, get: function () { pintar(); throw new Error("Contenido bloqueado"); }, set: function () {} });
  })();
  throw new Error("Contenido bloqueado");
}
/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Karliz
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Formulario: Envía "karliz", Recibe n/a, Aniversario n/a, Contraseña: karliz.
   El mensaje del cliente habla a "una gran mujer" y las fotos de la boda dicen "Francisco y Karla":
   la historia es PARA Karliz (Karla), DE Francisco.
   Historia del cliente literal en la película 0.
   26 fotos del cliente (assets/fotos/v) + 6 videos del cliente sin audio (carretera, sombreros, hermoso,
   confeti, primerbeso, baile) + 4 clips de stock de comun (atardecer, playa, viaje-juntos, baile-nuestra-cancion)
   + 18 animaciones hechas para este pedido (generador /mnt/project-files/kz/gen).
   Canciones del cliente, cada una desde su clímax: Thinking Out Loud (Ed Sheeran), La Mujer Perfecta (Kurt),
   Eres (Café Tacvba), Sólo Tú (Calibre 50), MMXXs (Virlán García).
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Francisco",
    nombreB: "Karliz",
    apodos: ["mi amor", "mi gran mujer"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Cada camino juntos",
    primeraCita: "",
    cancion: "Thinking Out Loud",
    artista: "Ed Sheeran",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu fuerza", "Que siempre estás conmigo"],
    suenos: ["Que siempre se cumpla nuestra promesa", "Muchos caminos y aventuras juntos", "Juntos hasta viejitos"],
    mensajeFinal: "Gracias por estar siempre conmigo, eres una gran mujer. No me cansaré de darle gracias a Dios de tenerte en mi camino. Te amo mucho, y espero que siempre se cumpla nuestra promesa: juntos hasta viejitos ☺️"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-karliz"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p08"), t1: fo("p04"), t2: fo("p17"),
    t3: fo("p22"), t4: fo("p12"), t5: fo("p14"),
    t6: fo("p18"), t7: fo("p15"),
    final: fo("p04"),
    puzzle: fo("p22"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/thinking-out-loud.mp3",
      "assets/audio/la-mujer-perfecta.mp3",
      "assets/audio/eres.mp3",
      "assets/audio/solo-tu.mp3",
      "assets/audio/mmxxs.mp3"
    ],
    canciones: [
      "Thinking Out Loud · Ed Sheeran",
      "La Mujer Perfecta · Kurt",
      "Eres · Café Tacvba",
      "Sólo Tú · Calibre 50",
      "MMXXs · Virlán García"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "karliz",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "522231053584", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Gracias por estar siempre conmigo, eres una gran mujer. ` +
              `4 películas y 1 serie de nuestra historia, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Karliz, mi gran mujer"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación, video o clip vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/" + n + ".webp?v=1", texto: t });
  const son = (i) => ({ musica: M.temporadas[i], cancion: M.canciones[i] });
  const cred = (...extra) => [["Protagonizada por", `${P.nombreB} y ${P.nombreA}`], ...extra, ["Dirección", P.nombreA]];

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    {
      num: 0, tipo: "pelicula", titulo: "Juntos Hasta Viejitos", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Gracias por estar siempre conmigo. Una promesa que vamos a cumplir: juntos hasta viejitos. Basada en una historia real.",
      creditos: cred(["Guion", "Escrito por Francisco, con todo su amor"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Juntos Hasta Viejitos", duracion: 132,
        descripcion: "Mis palabras para ti, tal como salen del corazón.",
        escenas: [
          V("titulo", "Karliz,", "esto es para ti."),
          Fv("p14", "Gracias por estar", "siempre conmigo,"),
          V("granmujer", "eres una", "gran mujer,"),
          Fv("p08", "no me cansaré", "de darle gracias a Dios"),
          V("dios", "de tenerte", "en mi camino,"),
          Fv("p11", "te amo mucho", "❤"),
          V("promesa", "y espero que siempre", "se cumpla nuestra promesa"),
          Fv("p15", "de juntos", "hasta viejitos ☺️"),
          V("viejitos", "Tú y yo, de la mano,", "hoy, mañana y siempre."),
          Fv("p22", "Te amo, Karliz.", "Esta es nuestra promesa. ∞")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "La Mujer Perfecta", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(1), top10: true,
      sinopsis: "Eres una gran mujer, y esta película es para decirte todo lo que admiro de ti.",
      creditos: cred(["Guion", "Todo lo que admiro de ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "La Mujer Perfecta", duracion: 140,
        descripcion: "Todo lo que admiro de ti.",
        escenas: [
          V("perfecta", "Para mí, tú eres", "la mujer perfecta."),
          Fv("p17", "Mereces flores, música", "y todo el cariño del mundo. 🌸"),
          Fv("p05", "Tu sonrisa", "alegra cualquier día."),
          V("admiro", "Admiro tu fuerza,", "tu corazón y tu manera de amar."),
          Fv("p13", "Contigo todo", "es más bonito."),
          Fv("p24", "Cada detalle para ti", "lo hago con todo mi amor. 🌷"),
          V("hermoso", "Todo sigue igual…", "o hasta más hermoso. 💛"),
          Fv("p10", "A tu lado", "todo florece. 🦋"),
          V("gracias", "Gracias", "por estar siempre conmigo."),
          Fv("p09", "Eres mi gran mujer,", "y le doy gracias a Dios por ti. 🙏")
        ],
        recompensa: "Cupón: un desayuno juntos, yo lo preparo ☕"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Nuestra Boda", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(2), top10: true,
      sinopsis: "Las fotos de nuestra boda: Francisco y Karla, el día que nos prometimos el uno al otro.",
      creditos: cred(["Guion", "Nuestra boda"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Nuestra Boda", duracion: 102,
        descripcion: "Un capítulo con las fotos de nuestra boda.",
        escenas: [
          Fv("p06", "Francisco y Karla:", "nuestra boda."),
          Fv("p03", "Ese día te elegí", "para toda la vida."),
          Fv("p22", "Un beso", "para sellar nuestra promesa. 💋"),
          Fv("p04", "Tú a mi lado,", "lo más bonito de mi vida."),
          Fv("p21", "Y a celebrar", "con todos los que nos quieren. 💃"),
          Fv("p20", "El comienzo", "de una nueva aventura juntos."),
          Fv("p19", "Contigo, hasta en moto", "rumbo a nuestra nueva vida. 🏍️"),
          Fv("p23", "Nuestra promesa:", "juntos hasta viejitos. 💍")
        ],
        recompensa: "Cupón: una cena romántica, yo invito 🍷"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Sólo Tú", anio: 2026, clasificacion: "TP",
      imagen: F.t6, ...son(3), top10: true,
      sinopsis: "Caminos, paseos y aventuras: en todas, sólo tú.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Sólo Tú", duracion: 106,
        descripcion: "Nuestras aventuras juntos.",
        escenas: [
          V("solotu", "En mi corazón", "sólo tú."),
          V("carretera", "Cada carretera", "es mejor contigo. 🏍️"),
          Fv("p18", "Conocer lugares nuevos", "de tu mano."),
          Fv("p16", "Pueblos, plazas y caminos:", "todo es bonito contigo."),
          Fv("p12", "Mi copiloto favorita", "en cada aventura."),
          V("camino", "Contigo", "en cada camino."),
          Fv("p02", "Gritar juntos,", "reír juntos. ⚽"),
          V("viaje-juntos", "A donde vayas,", "voy contigo."),
          Fv("p13", "Cada paseo contigo", "es un recuerdo bonito."),
          V("atardecer", "Y todos los atardeceres", "que nos faltan por ver. 🌅")
        ],
        recompensa: "Cupón: un paseo a donde tú quieras 🛣️"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Nuestra Promesa", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Juntos hasta viejitos: nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Celebrar Contigo", duracion: 80,
          descripcion: "Cada fiesta es mejor a tu lado.",
          escenas: [
            V("fiesta", "Cada celebración", "es mejor contigo."),
            Fv("p07", "Empezar cada año", "a tu lado. 🎉"),
            V("sombreros", "Bailar, cantar", "y disfrutar juntos. 🤠"),
            Fv("p05", "Brindar por nosotros", "y por lo que viene. 🍻"),
            V("baile", "Bailar contigo", "es mi lugar favorito."),
            Fv("p20", "Contigo la vida", "es una fiesta. 🎶")
          ],
          recompensa: "Cupón: una noche de baile, tú y yo 💃"
        },
        {
          titulo: "Ya Gané Contigo", duracion: 80,
          descripcion: "Lo que todos ven cuando estamos juntos.",
          escenas: [
            Fv("p25", "Hasta en internet lo saben:", "ya gané contigo. 😎"),
            Fv("p23", "Y no hay nada", "que me haga más feliz."),
            V("baile-nuestra-cancion", "Tu risa", "es mi canción favorita."),
            Fv("p09", "Abrazados,", "el tiempo se detiene."),
            V("recuerdos", "Cada recuerdo contigo", "es un tesoro."),
            Fv("p14", "Contigo me siento", "en casa. 🏡")
          ],
          recompensa: "Cupón: una película juntos, tú eliges 🍿"
        },
        {
          titulo: "Hasta Viejitos", duracion: 84,
          descripcion: "La promesa que vamos a cumplir.",
          escenas: [
            V("siempre", "Para siempre,", "tú y yo."),
            Fv("p26", "Que Dios nos permita", "seguir este camino juntos."),
            V("playa", "Caminar juntos", "toda la vida."),
            V("viejitos", "Y cumplir nuestra promesa:", "juntos hasta viejitos. ☺️"),
            Fv("p11", "Te amo mucho,", "mi gran mujer."),
            V("teamo", "Te amo, Karliz.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p17"), texto: "El papel principal siempre fue tuyo, Karliz: mi gran mujer." },
    { titulo: "Locación", img: fo("p18"), texto: "Cada camino, cada pueblito y cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p04"), texto: M.canciones.slice(0, 4).join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p05"), texto: "Ninguna. Cada momento contigo se queda. ✨" }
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
`Para Karliz:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo primero que te gustó de mí: ${r[1]}. Yo todavía no termino de contar todo lo que me gusta de ti.

Lo que te gustaría volver a vivir: ${r[2]}. Lo viviría contigo mil veces.

Y el lugar al que quieres ir: ${r[3]}. Ahí vamos a ir juntos, como siempre.

${P.mensajeFinal}

Con todo mi amor,
Francisco`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Francisco"],
    ["Protagonizada por", "Karliz"],
    ["Dirección", "Francisco"],
    ["Guion", "Juntos hasta viejitos"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Cada camino y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Cada beso tuyo"],
    ["Fotografía", "Tu sonrisa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A Dios, por ponerte en mi camino. Y a ti, Karliz, por estar siempre conmigo."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Karliz. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… hasta que seamos viejitos.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: muchos caminos más, siempre juntos. ✨",
    sorpresa: "Te amo mucho, Karliz ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
