/* ===== BLOQUEO POR PAGO PENDIENTE (2026-12-09 11:37 PM, falta de respuesta y de pago). Para desbloquear: PAGO_PENDIENTE = false y subir ?v= en los HTML ===== */
window.PAGO_PENDIENTE = true;
if (window.PAGO_PENDIENTE) {
  (function () {
    var pintar = function () {
      document.title = "Contenido bloqueado";
      document.body.innerHTML = '<div style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:2rem;text-align:center;background:#141414;color:#fff;font:18px/1.5 system-ui,sans-serif"><div style="font-size:3rem">🔒</div><h1 style="margin:0;font-size:1.6rem">Contenido bloqueado</h1><p style="margin:0;color:#bbb;max-width:28rem">Este contenido no está disponible por el momento.</p></div>';
    };
    if (document.body) pintar(); else document.addEventListener("DOMContentLoaded", pintar);
    Object.defineProperty(window, "TDN", { configurable: false, get: function () { pintar(); throw new Error("Contenido bloqueado"); }, set: function () {} });
  })();
  throw new Error("Contenido bloqueado");
}
/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Jieson
   Paquete Nuestro Capítulo ($79): 4 películas, 1 serie (3 episodios), 1 juego (memorama).
   Envía: n/a (→ "Quien te ama"). Recibe: Jieson ("Jieson mi amor"). Aniversario: n/a. Contraseña: amor.
   Sin historia del cliente: textos románticos generales a partir de las fotos y las letras de las canciones.
   25 fotos del cliente (assets/fotos/v) + 6 videos (combi, felices, girasoles, gasolinera, beso, sorpresa; sin audio)
   + 20 animaciones hechas para este pedido + 1 clip de stock (atardecer).
   Canciones del cliente, cada una desde su clímax: Pero Te Conocí (Reik), Hasta Mi Último Día,
   Amor Sincero (Grupo Bryndis), Mi Amor Por Ti.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Jieson",
    apodos: ["mi amor", "el amor de mi vida"],
    fechaInicio: "",
    aniosManual: 1,
    ciudad: "Cada camino juntos",
    primeraCita: "",
    cancion: "Pero Te Conocí",
    artista: "Reik",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tus detalles", "Tu forma de cuidarme"],
    suenos: ["Seguir a tu lado hasta mi último día", "Muchos caminos y aventuras juntos", "Envejecer contigo"],
    mensajeFinal: "Te amo, Jieson. Desde que te conocí mi vida es más bonita, y mi único sueño es seguir a tu lado hasta mi último día. ❤"
  };
  P.anioInicio = 2026;
  P.anios = P.aniosManual || 1;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const F = {
    hero: "assets/fotos/hero.webp?v=1",
    perfilB: fo("perfil-jieson"),
    perfilPareja: fo("perfil-pareja"),
    // t0..t5 también son las cartas del memorama de fotos
    t0: fo("p02"), t1: fo("p11"), t2: fo("p08"),
    t3: fo("p25"), t4: fo("p05"), t5: fo("p13"),
    t6: fo("p17"), t7: fo("p10"),
    final: fo("p02"),
    puzzle: fo("p05"),
    puzzle2: "",
    postCreditos: "assets/video/v/teamo.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [
      "assets/audio/pero-te-conoci.mp3",
      "assets/audio/hasta-mi-ultimo-dia.mp3",
      "assets/audio/amor-sincero.mp3",
      "assets/audio/mi-amor-por-ti.mp3",
      "assets/audio/pero-te-conoci-b.mp3"
    ],
    canciones: [
      "Pero Te Conocí · Reik",
      "Hasta Mi Último Día",
      "Amor Sincero · Grupo Bryndis",
      "Mi Amor Por Ti",
      "Pero Te Conocí · Reik"
    ],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "amor",
    pistaPassword: "Lo que siento por ti",
    estreno: ""
  };

  const notificacion = { whatsapp: "527227740183", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Historia de amor",
    heroTag: "NUESTRA HISTORIA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `Nunca imaginé que alguien pudiera cambiar tanto mi vida… pero te conocí. ` +
              `4 películas y 1 serie de nuestra historia, para ${P.nombreB}.`,
    estrenoTexto: `4 películas y 1 serie de nuestra historia, solo para ti`,
    generos: ["Romance", "Drama romántico", "Basada en una historia real"],
    filaRecomendada: "Para Jieson, el amor de mi vida"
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
      num: 0, tipo: "pelicula", titulo: "Pero Te Conocí", anio: 2026, clasificacion: "TP",
      imagen: F.t0, ...son(0), top10: true,
      sinopsis: "Nunca imaginé que alguien pudiera cambiar tanto mi vida… pero te conocí. Basada en una historia real.",
      creditos: cred(["Guion", "El día que llegaste a mi vida"], ["Banda sonora", M.canciones[0]]),
      episodios: [{
        titulo: "Pero Te Conocí", duracion: 138,
        descripcion: "Cómo cambió mi vida desde que llegaste.",
        escenas: [
          V("titulo", "Jieson,", "esta historia es para ti."),
          Fv("p02", "Nunca imaginé que alguien", "pudiera cambiar tanto mi vida…"),
          V("conoci", "pero te conocí,", "y todo empezó a tener sentido."),
          Fv("p05", "Llegaste sin explicación,", "como una estrella en medio del mar."),
          V("curaste", "Llenaste mi vida de luz", "y me curaste el corazón."),
          Fv("p11", "Desde entonces, cada día contigo", "es mi parte favorita."),
          V("girasoles", "Tus detalles, tus abrazos, tus besos…", "todo de ti me enamora."),
          Fv("p17", "Contigo aprendí", "lo que de verdad es el amor."),
          Fv("p06", "Gracias por llegar a mi vida", "y quedarte en ella."),
          V("corazon", "Te amo, mi amor,", "hoy y siempre. ❤")
        ],
        recompensa: "Cupón: una cita donde tú eliges todo 🌹"
      }]
    },
    {
      num: 1, tipo: "pelicula", titulo: "Hasta Mi Último Día", anio: 2026, clasificacion: "TP",
      imagen: F.t2, ...son(1), top10: true,
      sinopsis: "Si me preguntas qué quiero de la vida, la respuesta eres tú. Hoy, mañana y hasta mi último día.",
      creditos: cred(["Guion", "Mis promesas para ti"], ["Banda sonora", M.canciones[1]]),
      episodios: [{
        titulo: "Hasta Mi Último Día", duracion: 140,
        descripcion: "Todo lo que te prometo.",
        escenas: [
          V("ultimodia", "Si me preguntas qué quiero de la vida…", "te quiero a ti."),
          Fv("p08", "Quiero tenerte todos mis años", "y estar a tu lado cada mañana."),
          V("acierto", "Elegirte a ti", "fue mi mejor acierto."),
          Fv("p14", "No es un momento ni un capricho:", "contigo me quiero quedar."),
          V("camino", "Quiero ser parte de todos tus días", "y de cada historia que vivamos."),
          Fv("p10", "Amo la forma en que me cuidas", "y cómo me haces soñar."),
          V("envejecer", "Mi único sueño", "es seguir a tu lado."),
          Fv("p15", "Que Dios nos permita", "seguir este camino juntos."),
          Fv("p02", "No importa el tiempo", "ni lo que nos pase:"),
          V("nadacambiaria", "no te cambiaría por nada,", "te amaré hasta mi último día. ∞")
        ],
        recompensa: "Cupón: un desayuno juntos, yo lo preparo ☕"
      }]
    },
    {
      num: 2, tipo: "pelicula", titulo: "Amor Sincero", anio: 2026, clasificacion: "TP",
      imagen: F.t3, ...son(2), top10: true,
      sinopsis: "Todo lo que me enamora de ti, con el amor más sincero que tengo.",
      creditos: cred(["Guion", "Todo lo que amo de ti"], ["Banda sonora", M.canciones[2]]),
      episodios: [{
        titulo: "Amor Sincero", duracion: 126,
        descripcion: "Lo que me enamora de ti.",
        escenas: [
          V("sincero", "Esto es lo que", "me enamora de ti."),
          Fv("p25", "Tu forma de sorprenderme", "con cada detalle."),
          Fv("p21", "Tu sonrisa,", "que alegra cualquier día."),
          V("girasol", "Tú iluminas mis días", "como nadie más."),
          Fv("p20", "Tu forma de ser,", "tan único, tan tú."),
          Fv("p24", "Tu nobleza", "y tu corazón sincero."),
          V("afortunada", "Contigo soy", "la persona más afortunada."),
          Fv("p23", "Tu fuerza para salir adelante", "me inspira cada día."),
          Fv("p12", "Soy la eterna enamorada", "de tus ojos."),
          V("regalo", "Eres el regalo más bonito", "que me dio la vida. 🌻")
        ],
        recompensa: "Cupón: un masaje cuando tú quieras 💆‍♂️"
      }]
    },
    {
      num: 3, tipo: "pelicula", titulo: "Mi Amor Por Ti", anio: 2026, clasificacion: "TP",
      imagen: F.t5, ...son(3), top10: true,
      sinopsis: "Caminos, paseos y aventuras: cada momento a tu lado se vuelve un recuerdo bonito.",
      creditos: cred(["Guion", "Nuestras aventuras"], ["Banda sonora", M.canciones[3]]),
      episodios: [{
        titulo: "Mi Amor Por Ti", duracion: 150,
        descripcion: "Nuestras aventuras juntos.",
        escenas: [
          V("copiloto", "Mi lugar favorito", "siempre será a tu lado."),
          Fv("p13", "Tú al volante, yo a tu lado:", "el mejor viaje."),
          V("combi", "Cada aventura contigo", "se vuelve un recuerdo bonito."),
          Fv("p07", "Conocer lugares nuevos", "de tu mano."),
          Fv("p15", "Caminar juntos,", "paso a paso."),
          V("felices", "Que la vida nos lleve", "a donde seamos felices."),
          Fv("p01", "Contigo hasta un paseo sencillo", "se vuelve especial."),
          V("recuerdos", "Cada recuerdo contigo", "es un tesoro."),
          Fv("p09", "Y aunque te quedes dormido…", "me encanta verte a mi lado. 😊"),
          V("amorporti", "Todo mi amor es para ti,", "y algo nuevo nos espera. ✨")
        ],
        recompensa: "Cupón: un paseo a donde tú quieras 🚗"
      }]
    },

    /* =================== SERIE =================== */
    {
      num: 4, tipo: "serie", titulo: "Que la Vida Nos Lleve", anio: 2026, clasificacion: "TP",
      imagen: F.t1, ...son(4), top10: true,
      sinopsis: "Que la vida nos lleve a donde seamos felices: nuestra historia en 3 episodios.",
      creditos: cred(["Guion", "Escrito con todo mi amor"], ["Banda sonora", M.canciones[4]]),
      episodios: [
        {
          titulo: "Copiloto de Mi Vida", duracion: 80,
          descripcion: "En cada camino, tú y yo.",
          escenas: [
            Fv("p11", "En cada camino,", "tú y yo."),
            Fv("p20", "Tú manejando,", "yo enamorándome más."),
            V("gasolinera", "Hasta una parada en la gasolinera", "contigo se vuelve una aventura. 🇲🇽"),
            V("atardecer", "Ver juntos", "todos los atardeceres."),
            Fv("p13", "No importa el destino", "si vamos juntos."),
            Fv("p10", "Contigo a mi lado,", "todo está bien. 🚗")
          ],
          recompensa: "Cupón: una cena, yo invito 🍽️"
        },
        {
          titulo: "Nuestros Momentos", duracion: 80,
          descripcion: "Los momentos sencillos que más valen.",
          escenas: [
            Fv("p03", "Los momentos sencillos", "son los que más valen."),
            Fv("p04", "Abrazados,", "el tiempo se detiene."),
            V("beso", "Y esa sonrisa tuya…", "es mi momento favorito del día. 😘"),
            V("gracias", "Gracias", "por cuidar mi vida."),
            Fv("p14", "Contigo me siento", "en casa."),
            Fv("p12", "Te amo, mi amor,", "en todas tus versiones. ✍️")
          ],
          recompensa: "Cupón: una película juntos, tú eliges 🍿"
        },
        {
          titulo: "Hasta Donde Seamos Felices", duracion: 86,
          descripcion: "El capítulo que estamos escribiendo.",
          escenas: [
            V("felices", "Que la vida nos lleve", "a donde seamos felices."),
            V("sorpresa", "Cada sorpresa a tu lado", "me llena el corazón. 🎈"),
            Fv("p05", "Contigo quiero", "todas mis mañanas."),
            V("girasoles", "Y que nunca falten", "los besos y las flores. 🌻"),
            Fv("p02", "Tú y yo,", "para siempre."),
            V("teamo", "Te amo, Jieson.", "❤ Ahora ve a El Final.")
          ],
          recompensa: "Ya puedes ver: EL FINAL 🔴"
        }
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("p21"), texto: "El papel principal siempre fue tuyo, Jieson: el amor de mi vida." },
    { titulo: "Locación", img: fo("p07"), texto: "Cada camino, cada pueblito y cada lugar donde hemos sido felices juntos." },
    { titulo: "Banda sonora", img: fo("p02"), texto: M.canciones.slice(0, 4).join(" · ") },
    { titulo: "Escenas eliminadas", img: fo("p09"), texto: "Ninguna. Hasta tus siestas son mis escenas favoritas. ✨" }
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
`Para Jieson:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Lo primero que te gustó de mí: ${r[1]}. Yo todavía no termino de contar todo lo que me gusta de ti.

Lo que te gustaría volver a vivir: ${r[2]}. Lo viviría contigo mil veces.

Y el lugar al que quieres ir: ${r[3]}. Que la vida nos lleve ahí, y a donde seamos felices.

${P.mensajeFinal}

Con todo mi amor,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Jieson"],
    ["Dirección", "Quien te ama"],
    ["Guion", "Desde que te conocí"],
    ["Banda sonora", M.canciones.slice(0, 4).join(" · ")],
    ["Locaciones", "Cada camino y cada lugar donde fuimos felices"],
    ["Efectos especiales", "Cada beso tuyo"],
    ["Fotografía", "Tu sonrisa"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Jieson, por llegar a mi vida y quedarte en ella."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Jieson. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Esta historia acaba de ser renovada… hasta mi último día.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: muchos caminos más, a donde seamos felices. ✨",
    sorpresa: "Te amo, Jieson ❤"
  };

  // Paquete de $79: solo el memorama de fotos en Juegos
  const arcades = ["memory"];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
