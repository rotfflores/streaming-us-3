/* ===== BLOQUEO POR PAGO PENDIENTE (2026-12-10 10:35 PM, falta de pago). Para desbloquear: borrar este bloque y subir ?v= en los HTML ===== */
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
/* =====================================================================
   TEMPORADAS DE NOSOTROS — Para Yazmin Andrea
   Paquete Temporadas de Nosotros ($199): 12 películas, 3 series (3 episodios c/u)
   y 7 juegos como retos (Código secreto, 2 Trivias, Memorama, Adivinanza,
   Completa la frase, Ordena la historia). Sin juegos arcade.
   Envía: n/a (firma "Quien te ama"). Recibe: Yazmin Andrea. Aniversario: n/a.
   Contraseña: yazmin.
   Historia (palabras del cliente, textual en la película 0): 9 años juntos, un momento
   delicado, quiere que ella vea lo importante que han sido estos 9 años y que es
   la persona que ama. Pidió que sea lo más romántico posible.
   Portada: la foto del ramo "¿Te quieres casar conmigo?" (pedido del cliente).
   14 canciones del cliente, cada una desde su clímax.
   Fotos del cliente (assets/fotos/v = foto completa sobre fondo difuminado)
   + animaciones hechas para este pedido.
   ===================================================================== */
window.TDN = (function () {

  /* 1. DATOS */
  const P = {
    nombreA: "Quien te ama",
    nombreB: "Yazmin Andrea",
    apodos: ["mi amor"],
    fechaInicio: "",
    aniosManual: 9,
    ciudad: "",
    primeraCita: "",
    cancion: "Nunca Te Faltó Amor",
    artista: "",
    viajes: [],
    dificiles: [],
    anecdota: "",
    culpableAnecdota: 0,
    gustosB: ["Tu sonrisa", "Tu forma de amar a nuestra familia", "Tu fuerza", "Tu mirada"],
    suenos: ["Seguir eligiéndonos cada día", "Caminar juntos hacia el altar", "Llegar a viejitos de la mano"],
    mensajeFinal: "Estos 9 años han sido lo más importante de mi vida, y tú eres la persona que amo. Hoy, mañana y siempre. ❤️"
  };
  P.anioInicio = 2017;
  P.anios = P.aniosManual;
  P.fechaCodigo = "";
  P.apodo = P.apodos[0];

  /* 2. FOTOS */
  const fo = (n) => "assets/fotos/" + n + ".webp?v=1";
  const pf = (n) => fo("p" + n);
  const F = {
    hero: fo("hero"),
    perfilB: fo("perfil-yazmin"),
    perfilPareja: fo("perfil-pareja"),
    t0: pf("049"), t1: pf("161"), t2: pf("075"), t3: pf("119"),
    t4: pf("108"), t5: pf("080"), t6: pf("097"), t7: pf("145"),
    final: pf("158"),
    puzzle: pf("049"),
    puzzle2: "",
    postCreditos: "assets/video/v/metas.webp?v=1"
  };

  /* 3. AUDIO / VIDEO (cada canción empieza en su clímax) */
  const A = (n) => "assets/audio/" + n + ".mp3";
  const T = {
    nunca:    { musica: A("nunca"),      cancion: "Nunca Te Faltó Amor" },
    nunca2:   { musica: A("nunca-2"),    cancion: "Nunca Te Faltó Amor" },
    venia:    { musica: A("venia"),      cancion: "La Venia Bendita · Marco Antonio Solís" },
    regalo:   { musica: A("regalo"),     cancion: "Regalo de Dios · Julión Álvarez" },
    regalo2:  { musica: A("regalo-2"),   cancion: "Regalo de Dios · Julión Álvarez" },
    hecha:    { musica: A("hecha"),      cancion: "Hecha Pa' Mí · Grupo Frontera" },
    hecha2:   { musica: A("hecha-2"),    cancion: "Hecha Pa' Mí · Grupo Frontera" },
    desde:    { musica: A("desde"),      cancion: "Desde Que Te Tengo · Carín León" },
    miranos:  { musica: A("miranos"),    cancion: "Míranos Ahora · Calibre 50" },
    miranos2: { musica: A("miranos-2"),  cancion: "Míranos Ahora · Calibre 50" },
    mundo:    { musica: A("mundo"),      cancion: "El Mundo a Tus Pies · Grupo Firme" },
    bonito:   { musica: A("bonito"),     cancion: "Bonito, Bonito · Thiago Navarro" },
    tienes:   { musica: A("tienes"),     cancion: "Lo Tienes Todo · Julión Álvarez" },
    final:    { musica: A("final"),      cancion: "Al Final del Día · Grupo Firme" },
    posible:  { musica: A("posible"),    cancion: "Si Es Posible · Edición Especial" },
    siempre:  { musica: A("siempre"),    cancion: "Contigo Siempre · Tony Aguirre" },
    siempre2: { musica: A("siempre-2"),  cancion: "Contigo Siempre · Tony Aguirre" },
    llevar:   { musica: A("llevar"),     cancion: "Aquí Hay Para Llevar · La Arrolladora Banda El Limón" },
    llevar2:  { musica: A("llevar-2"),   cancion: "Aquí Hay Para Llevar · La Arrolladora Banda El Limón" },
    hombre:   { musica: A("hombre"),     cancion: "Tu Hombre Ideal · Tony Aguirre" },
    hombre2:  { musica: A("hombre-2"),   cancion: "Tu Hombre Ideal · Tony Aguirre" }
  };
  const M = {
    intro: "assets/audio/intro.mp3",
    temporadas: [T.nunca.musica, T.venia.musica, T.regalo.musica, T.hecha.musica, T.desde.musica, T.miranos.musica],
    canciones: [T.nunca.cancion, T.venia.cancion, T.regalo.cancion, T.hecha.cancion, T.desde.cancion, T.miranos.cancion,
                T.mundo.cancion, T.bonito.cancion, T.tienes.cancion, T.final.cancion, T.posible.cancion, T.siempre.cancion,
                T.llevar.cancion, T.hombre.cancion],
    musica: "",
    videoFinal: "assets/video/v/continuara.mp4?v=1",
    audioRemitente: ""
  };

  /* 4. ACCESO Y NOTIFICACIÓN */
  const acceso = {
    demo: false,
    cualquierClave: false,
    password: "yazmin",
    pistaPassword: "Tu nombre",
    estreno: ""
  };

  const notificacion = { whatsapp: "526863147617", email: "", endpoint: "" };

  const sitio = {
    url: new URL("./", location.href).href,
    coincidencia: 100,
    clasificacion: "TP",
    clasificacionTexto: "Amor verdadero",
    heroTag: "UNA PRODUCCIÓN DE QUIEN TE AMA",
    heroTop: "N.º 1 en mi corazón",
    sinopsis: `9 años de amor, de familia y de elegirnos. ` +
              `12 películas y 3 series de nuestra historia, solo para ti, ${P.nombreB}.`,
    estrenoTexto: `12 películas y 3 series originales para ti, ${P.nombreB}`,
    generos: ["Romance", "Familia", "Basada en hechos reales"],
    filaRecomendada: "Para Yazmin Andrea, con todo mi amor"
  };

  /* 5. PELÍCULAS Y SERIES */
  // V(n): animación vertical en assets/video/v/ · Fv(n): foto completa en assets/fotos/v/
  const V = (n, ...t) => ({ img: "assets/video/v/" + n + ".mp4?v=1", poster: "assets/video/v/" + n + ".webp?v=1", texto: t });
  const Fv = (n, ...t) => ({ img: "assets/fotos/v/p" + n + ".webp?v=1", texto: t });
  const cred = (...extra) => [["Protagonizada por", "Yazmin Andrea"], ...extra, ["Dirección", "Quien te ama"]];
  const dur = (escenas, max) => Math.min(6 + 11 * escenas.length, max || 999);
  const peli = (num, titulo, track, imagen, sinopsis, descripcion, escenas, extra = {}) => ({
    num, tipo: "pelicula", titulo, anio: 2026, clasificacion: "TP", imagen, ...track, top10: num < 5,
    sinopsis, creditos: cred(["Banda sonora", track.cancion]),
    episodios: [{ titulo, descripcion, duracion: dur(escenas, extra.max), escenas, ...(extra.interaccion ? { interaccion: extra.interaccion } : {}), recompensa: extra.recompensa }]
  });
  const ep = (titulo, track, descripcion, escenas, recompensa) => ({ titulo, descripcion, duracion: dur(escenas), escenas, ...track, recompensa });

  const temporadas = [
    /* =================== PELÍCULAS =================== */
    peli(0, "Nueve Años", T.nunca, pf("049"),
      "Lo que le escribí a quien hizo este regalo, palabra por palabra. Una carta de 9 años de amor.",
      "Lo importante que han sido estos 9 años.", [
        V("titulo", "Yazmin Andrea:", "esta película es para ti."),
        Fv("001", "Cuando pedí este regalo,", "escribí esto, tal cual:"),
        Fv("010", "«Ya tenemos 9 años juntos", "y ahorita estamos pasando x un momento delicado"),
        Fv("075", "y kiero hacerle ver", "lo importante q an sido estos 9años"),
        Fv("049", "y q realmente es ala persona", "q amo»"),
        V("nueve", "Nueve años contigo", "son lo mejor que me ha pasado."),
        Fv("017", "Hoy te lo digo a ti, de frente:", "eres la persona que amo."),
        Fv("103", "Una historia de amor", "se escribe día a día."),
        V("teamo", "Te amo,", "Yazmin Andrea.")
      ], {
        max: 102,
        interaccion: {
          tipo: "codigo", modo: "texto", titulo: "Código secreto: nuestros años",
          pregunta: "¿Cuántos años llevamos juntos? Escríbelo con número o con letra.",
          placeholder: "Tu respuesta", respuestas: ["9", "nueve", "9 años", "nueve años"],
          pista: "Está en el título de esta película.",
          ok: "¡Nueve años! Y quiero muchísimos más contigo. ❤️"
        },
        recompensa: "Cupón: una cita solo tú y yo, yo la planeo 💖"
      }),

    peli(1, "¿Te Quieres Casar Conmigo?", T.venia, pf("161"),
      "Un mariachi, un ramo de rosas rojas y la pregunta más importante de mi vida.",
      "El día que te pedí que fueras mi esposa.", [
        V("anillo", "La pregunta más importante", "de mi vida."),
        Fv("151", "Ese día el mariachi", "tocó solo para ti."),
        Fv("153", "Un ramo de rosas rojas", "y un abrazo que lo dijo todo."),
        Fv("154", "Te abracé fuerte", "y no te quería soltar."),
        Fv("155", "En ese abrazo", "cabían nuestros 9 años."),
        Fv("161", "«¿Te quieres casar conmigo?»", "Y en tu mano, el anillo."),
        V("rosas", "Todas las rosas", "son para ti."),
        Fv("158", "Ese día lo supe otra vez:", "eres la mujer de mi vida."),
        Fv("156", "Quiero caminar contigo", "hasta el altar y más allá."),
        V("teamo", "Te amo,", "Yazmin Andrea.")
      ], {
        max: 110,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: el ramo",
          pregunta: "¿Qué decía el listón de tu ramo de rosas?",
          opciones: ["¿Te quieres casar conmigo?", "Feliz cumpleaños", "Gracias por todo"], correcta: 0,
          ok: "¡Esa pregunta! Y la volvería a hacer mil veces. 💍"
        },
        recompensa: "Cupón: una cena romántica para celebrar nuestro sí 🥂"
      }),

    peli(2, "Regalo de Dios", T.regalo, pf("016"),
      "Lo más bonito que hemos construido: nuestra familia.",
      "Mi regalo de Dios eres tú y lo que formamos juntos.", [
        V("familia", "Mi regalo", "de Dios."),
        Fv("021", "Contigo aprendí", "lo que es esperar con ilusión."),
        Fv("011", "Cada espera", "fue más bonita a tu lado."),
        Fv("016", "Ese día en el hospital", "te admiré más que nunca."),
        Fv("015", "Tu fuerza", "me dejó sin palabras."),
        Fv("137", "Celebramos cada bendición", "juntos."),
        Fv("142", "Nuestra familia", "es mi mayor tesoro."),
        Fv("048", "Gracias por darme", "la familia que siempre soñé."),
        V("hogar", "Contigo construí", "mi hogar.")
      ], {
        max: 110,
        interaccion: {
          tipo: "memory", titulo: "Memorama de nosotros",
          pares: [pf("049"), pf("075"), pf("080"), pf("119"), pf("145"), pf("097")]
        },
        recompensa: "Cupón: un día en familia, tú eliges el plan 🌳"
      }),

    peli(3, "Hecha Pa' Mí", T.hecha, pf("125"),
      "Una película solo para ella: su belleza, su sonrisa y todo lo que la hace única.",
      "Todo lo que admiro de ti.", [
        V("hecha", "Hecha", "para mí."),
        Fv("125", "Esa sonrisa", "me sigue enamorando."),
        Fv("087", "No importa cuántos años pasen:", "me sigues gustando igual."),
        Fv("109", "La más bonita", "de cualquier lugar."),
        Fv("006", "Tu mirada", "es mi lugar seguro."),
        V("sonrisa", "Tu sonrisa", "es mi lugar favorito."),
        Fv("072", "Tu forma de abrazarme", "me hace sentir en casa."),
        Fv("124", "Tan bonita", "que todavía me pones nervioso."),
        Fv("111", "Eres la mujer", "que siempre quise a mi lado. ❤️")
      ], {
        max: 100,
        interaccion: {
          tipo: "adivinanza", titulo: "Adivinanza",
          texto: "Se dibuja en tu cara, ilumina mis días y es mi lugar favorito. ¿Qué es?",
          placeholder: "Tu respuesta", respuestas: ["sonrisa", "tu sonrisa"],
          pista: "Aparece cuando estás feliz.",
          ok: "¡Tu sonrisa! La cosa más bonita que conozco. 😊"
        },
        recompensa: "Cupón: un día de consentirte, tú mandas 👑"
      }),

    peli(4, "Desde Que Te Tengo", T.desde, pf("003"),
      "Selfies, abrazos y miradas. Todo lo que cambió desde que llegaste.",
      "Desde que te tengo, todo es mejor.", [
        V("desde", "Desde que te tengo,", "todo es mejor."),
        Fv("003", "Desde que te tengo,", "sonrío más."),
        Fv("018", "Los días son más bonitos", "a tu lado."),
        Fv("019", "Contigo aprendí", "lo que es querer de verdad."),
        Fv("020", "Cualquier camino", "es mejor contigo de copiloto."),
        Fv("022", "Hasta descansar en el pasto", "se vuelve un buen recuerdo."),
        Fv("012", "Contigo hasta las noches", "brillan más."),
        Fv("036", "Mi lugar favorito", "es junto a ti."),
        Fv("052", "Si tuviera que elegir otra vez,", "te elegiría a ti."),
        V("beso", "Un beso tuyo", "y todo está bien.")
      ], { max: 110, recompensa: "Cupón: una tarde de abrazos sin prisa 🤗" }),

    peli(5, "Míranos Ahora", T.miranos, pf("149"),
      "De aquellas primeras fotos a las de hoy: 9 años después, aquí seguimos.",
      "Míranos ahora: seguimos juntos.", [
        V("miranos", "Míranos", "ahora."),
        Fv("001", "Así empezamos:", "dos jóvenes enamorados."),
        Fv("023", "Navidad tras Navidad,", "juntos."),
        Fv("032", "Año tras año,", "a tu lado."),
        Fv("055", "Fuimos creciendo", "y construyendo."),
        Fv("074", "Pasaron muchas cosas", "y aquí seguimos."),
        Fv("085", "Con las mismas ganas", "de estar juntos."),
        Fv("098", "Con más historia", "y más amor."),
        Fv("130", "Míranos ahora:", "9 años después."),
        Fv("149", "Y lo que falta,", "mi amor.")
      ], {
        max: 108,
        interaccion: {
          tipo: "completar", titulo: "Completa la frase",
          frase: "Míranos ___: después de 9 años seguimos juntos.",
          opciones: ["ahora", "nunca", "de lejos"], correcta: 0,
          ok: "¡Míranos ahora! Y lo que nos falta por vivir. ❤️"
        },
        recompensa: "Cupón: una sesión de fotos juntos, como antes 📸"
      }),

    peli(6, "El Mundo a Tus Pies", T.mundo, pf("145"),
      "Caminos, miradores, viñedos y mares. Quiero darte el mundo entero.",
      "Si pudiera, te daría el mundo.", [
        V("mundo", "El mundo", "a tus pies."),
        Fv("099", "Quiero llevarte", "a conocer el mundo."),
        Fv("104", "Cada lugar", "es más bonito contigo."),
        Fv("110", "Rutas nuevas,", "siempre de tu mano."),
        Fv("105", "Aunque haga frío,", "contigo todo es cálido."),
        Fv("114", "Hasta en el mar", "te robo un beso."),
        Fv("066", "Frente al mar", "me sobra todo menos tú."),
        Fv("145", "Las mejores vistas", "son las que veo contigo."),
        Fv("144", "Contigo quiero conocer", "todos los rincones."),
        V("viajes", "Contigo,", "a donde sea.")
      ], { max: 110, recompensa: "Cupón: un viaje juntos, tú eliges el destino ✈️" }),

    peli(7, "Bonito, Bonito", T.bonito, pf("089"),
      "Las risas, las locuras y los momentos bonitos de un amor que no se cansa.",
      "Lo bonito de tenernos.", [
        V("bonito", "Bonito, bonito", "es estar contigo."),
        Fv("089", "Contigo me río", "como con nadie."),
        Fv("127", "Hasta disfrazados", "hacemos el mejor equipo."),
        Fv("128", "Cualquier salida", "es una fiesta contigo."),
        Fv("062", "Días de sol", "y risas."),
        Fv("139", "Contigo todo", "se disfruta más."),
        Fv("073", "Tu alegría", "es contagiosa."),
        Fv("028", "Hasta las fotos improvisadas", "salen bonitas contigo."),
        Fv("113", "Que nunca se nos quite", "lo locos."),
        V("beso", "Y tus besos,", "mi debilidad.")
      ], { max: 100, recompensa: "Cupón: una tarde de risas, tú eliges la película 🍿" }),

    peli(8, "Lo Tienes Todo", T.tienes, pf("053"),
      "Fuerte, bonita, buena mamá y la mejor compañera. Lo tienes todo.",
      "Todo lo que eres para mí.", [
        V("todo", "Lo tienes", "todo."),
        Fv("053", "Eres una gran mamá,", "y lo admiro cada día."),
        Fv("042", "Tu ternura", "se nota en todo lo que haces."),
        Fv("123", "Cuidas a nuestra familia", "con un amor que no tiene medida."),
        Fv("064", "Eres fuerte,", "incluso cuando nadie lo nota."),
        Fv("051", "Tus besos", "me recargan el alma."),
        Fv("078", "Tienes un corazón", "enorme."),
        Fv("119", "Y una sonrisa", "que lo cambia todo."),
        V("cuidar", "Quiero cuidarte", "toda la vida.")
      ], {
        max: 106,
        interaccion: {
          tipo: "quiz", titulo: "Trivia: lo que más me gusta de ti",
          pregunta: "¿Qué es lo que más me gusta de ti?",
          opciones: ["Tu sonrisa", "Tu corazón", "Todo"], correcta: "todas",
          ok: "¡Todas son correctas! Lo tienes todo, mi amor. ❤️"
        },
        recompensa: "Cupón: un desayuno en la cama ☕"
      }),

    peli(9, "Al Final del Día", T.final, pf("076"),
      "Los días sencillos, los viajes en carro y la vida de todos los días. Al final del día, siempre tú.",
      "Al final del día, siempre tú.", [
        V("dia", "Al final del día,", "siempre tú."),
        Fv("076", "Los caminos", "son mejores contigo."),
        Fv("071", "Lo de todos los días", "es lo que más valoro."),
        Fv("095", "Nuestras risas", "en el carro."),
        Fv("054", "Nuestra casa,", "nuestro lugar."),
        Fv("092", "Una comida juntos", "y el día ya es bueno."),
        Fv("088", "Gracias por cada día", "a mi lado."),
        Fv("091", "Gracias por tu paciencia", "y por quedarte."),
        V("gracias", "Gracias", "por estos 9 años.")
      ], { max: 110, recompensa: "Cupón: una comida de tu antojo, yo invito 🍽️" }),

    peli(10, "Si Es Posible", T.posible, pf("079"),
      "Sé que no todo ha sido fácil. Esta película es para decirte que yo sigo aquí y que te sigo eligiendo.",
      "Te sigo eligiendo.", [
        V("posible", "Si es posible,", "te elijo otra vez."),
        Fv("079", "Sé que estamos pasando", "por un momento difícil."),
        Fv("080", "Pero no hay un solo día", "en que no te ame."),
        Fv("086", "Estos 9 años me enseñaron", "que juntos podemos con todo."),
        Fv("108", "Quiero escucharte,", "entenderte y cuidarte mejor."),
        V("juntos", "Juntos", "en las buenas y en las malas."),
        Fv("090", "Si es posible,", "quiero seguir a tu lado."),
        Fv("115", "Quiero ser tu refugio", "y tu paz."),
        Fv("129", "Porque tú eres", "la persona que amo."),
        V("teamo", "Te amo,", "Yazmin Andrea.")
      ], { max: 110, recompensa: "Cupón: una plática tranquila, solo tú y yo, con todo el tiempo del mundo 💬" }),

    peli(11, "Contigo Siempre", T.siempre, pf("158"),
      "Lo que viene: el altar, nuestra familia y una vida entera de la mano.",
      "Contigo siempre.", [
        V("siempre", "Contigo", "siempre."),
        Fv("049", "Quiero seguir escribiendo", "esta historia contigo."),
        Fv("138", "Quiero seguir creciendo", "a tu lado."),
        Fv("146", "Ver crecer a nuestra familia", "juntos."),
        Fv("159", "Caminar contigo", "hasta el altar."),
        V("metas", "Lo mejor", "está por venir."),
        Fv("145", "Muchos lugares", "por conocer."),
        Fv("097", "Muchos años", "por vivir."),
        V("viejitos", "Quiero llegar", "a viejitos contigo."),
        Fv("161", "Contigo siempre,", "Yazmin Andrea. ❤️")
      ], {
        max: 110,
        interaccion: {
          tipo: "ordenar", titulo: "Ordena la historia",
          eventos: [
            "Llegaste a mi vida,",
            "formamos una familia,",
            "cumplimos 9 años juntos",
            "y quiero elegirte toda la vida. ❤️"
          ],
          ok: "¡Historia completa! Y lo mejor está por venir."
        },
        recompensa: "Cupón: escribir juntos nuestra lista de sueños 📝"
      }),

    /* =================== SERIES =================== */
    {
      num: 12, tipo: "serie", titulo: "Aventuras de los Dos", anio: 2026, clasificacion: "TP",
      imagen: pf("104"), ...T.llevar, top10: false,
      sinopsis: "Viñedos, muelles, miradores y cabañas. Nuestros viajes, en tres episodios.",
      creditos: cred(["Banda sonora", "Aquí Hay Para Llevar · Tu Hombre Ideal"]),
      episodios: [
        ep("Ruta del Vino", T.llevar, "Arcos de piedra, barricas y frío rico.", [
          Fv("110", "Un viaje", "solo tú y yo."),
          Fv("104", "Arcos de piedra", "y tu mano en la mía."),
          Fv("106", "Frío afuera,", "calor contigo."),
          Fv("107", "Tu sonrisa", "en cada parada."),
          Fv("109", "Tú, entre barricas,", "más bonita que el paisaje."),
          Fv("108", "Quiero más viajes", "así contigo.")
        ], "Cupón: una escapada de fin de semana 🍷"),
        ep("Mar y Muelles", T.llevar2, "Lanchas, chalecos y besos con brisa.", [
          Fv("113", "Chalecos puestos", "y listos para la aventura."),
          Fv("114", "Un beso", "en medio del mar."),
          Fv("115", "Los barcos,", "el puerto y tú."),
          Fv("067", "Atardeceres", "que no se olvidan."),
          Fv("118", "Arena, sol", "y familia."),
          V("viajes", "Contigo,", "a donde sea.")
        ], "Cupón: un día de playa juntos 🌊"),
        ep("Caminos y Cabañas", T.hombre2, "Miradores, montañas y noches tranquilas.", [
          Fv("100", "Miradores", "y carreteras."),
          Fv("058", "Las alturas", "nunca me dieron miedo contigo."),
          Fv("144", "Una cabaña", "y tú."),
          Fv("133", "Paseos por la ciudad", "de tu mano."),
          Fv("134", "Cada paseo", "es un recuerdo nuevo."),
          V("hombre", "Quiero ser", "tu hombre ideal.")
        ], "Cupón: una noche en una cabaña 🏡")
      ]
    },
    {
      num: 13, tipo: "serie", titulo: "Nuestra Familia", anio: 2026, clasificacion: "TP",
      imagen: pf("126"), ...T.regalo2, top10: false,
      sinopsis: "Navidades, domingos y risas: la familia que formamos juntos.",
      creditos: cred(["Reparto", "Nuestra familia"], ["Banda sonora", "Regalo de Dios · Míranos Ahora · Hecha Pa' Mí"]),
      episodios: [
        ep("Navidades", T.regalo2, "Árboles, luces y abrazos.", [
          V("navidad", "Cada Navidad", "es mejor contigo."),
          Fv("013", "Luces de colores", "y tú a mi lado."),
          Fv("082", "Un árbol,", "una foto y nosotros."),
          Fv("083", "Toda la familia", "junto al árbol."),
          Fv("120", "El calor de nuestro hogar", "en diciembre."),
          Fv("121", "Que sigamos celebrando", "muchas Navidades juntos.")
        ], "Cupón: armar juntos el árbol y ver una película navideña 🎄"),
        ep("Domingos en Familia", T.miranos2, "Iglesia, paseos y fotos de familia.", [
          Fv("029", "Tú, yo", "y nuestra familia."),
          Fv("063", "Domingos", "juntos."),
          Fv("065", "Dando gracias", "por lo que tenemos."),
          Fv("126", "La familia que formamos", "es mi orgullo."),
          Fv("117", "Paseos con algodón de azúcar", "y risas."),
          Fv("148", "Gracias por esta familia,", "mi amor.")
        ], "Cupón: un domingo en familia, tú eliges a dónde ⛪"),
        ep("Risas en Familia", T.hecha2, "Selfies, carro y caras chistosas.", [
          Fv("050", "Las risas", "en cada paseo."),
          Fv("059", "Selfies de familia", "que valen oro."),
          Fv("061", "Abrazos", "apretados."),
          Fv("096", "Caras chistosas", "y mucho amor."),
          Fv("069", "Que nunca nos falten", "las risas."),
          V("hogar", "Contigo construí", "mi hogar.")
        ], "Cupón: una noche de juegos en familia 🎲")
      ]
    },
    {
      num: 14, tipo: "serie", titulo: "Tú y Yo, Siempre", anio: 2026, clasificacion: "TP",
      imagen: pf("080"), ...T.hombre, top10: false,
      sinopsis: "Lo que somos, lo que viene y una promesa. El último capítulo antes del final.",
      creditos: cred(["Guion", "Escrito con el corazón"], ["Banda sonora", "Tu Hombre Ideal · Nunca Te Faltó Amor · Contigo Siempre"]),
      episodios: [
        ep("Lo Que Somos", T.hombre, "Dos personas que se siguen eligiendo.", [
          Fv("057", "Tú y yo,", "después de todo."),
          Fv("094", "Dos que se eligen", "todos los días."),
          Fv("097", "Tu cabeza junto a la mía,", "mi lugar favorito."),
          Fv("119", "Lo nuestro", "es de verdad."),
          Fv("080", "Un beso", "que me sigue temblando."),
          V("hombre", "Quiero ser", "tu hombre ideal.")
        ], "Cupón: una noche de canciones, tú eliges la lista 🎶"),
        ep("Lo Que Viene", T.nunca2, "Todo lo que soñamos juntos.", [
          V("metas", "Lo mejor", "está por venir."),
          Fv("145", "Más viajes,", "más paisajes."),
          Fv("138", "Más familia,", "más amor."),
          Fv("158", "Una boda", "que soñar juntos."),
          Fv("049", "Y muchos años más", "de nosotros."),
          V("viejitos", "Quiero llegar", "a viejitos contigo.")
        ], "Cupón: soñar juntos nuestra boda 💍"),
        ep("Para Siempre", T.siempre2, "El final de esta serie y el principio de lo que sigue.", [
          Fv("161", "Te pedí que te casaras conmigo", "y lo volvería a hacer mil veces."),
          V("cuidar", "Quiero cuidarte", "toda la vida."),
          Fv("075", "Nueve años,", "y te sigo eligiendo."),
          Fv("079", "Eres la persona", "que amo."),
          V("teamo", "Te amo,", "Yazmin Andrea."),
          V("continuara", "Esta historia continúa…", "Ahora te toca a ti: ve a El Final. ❤️")
        ], "Ya puedes ver: EL FINAL 🔴")
      ]
    }
  ];

  /* 6. DETRÁS DE CÁMARAS */
  const extras = [
    { titulo: "Casting", img: fo("perfil-pareja"), texto: "El papel protagónico siempre fue tuyo, Yazmin Andrea." },
    { titulo: "Reparto", img: pf("126"), texto: "Nuestra familia: el mejor elenco que existe." },
    { titulo: "Locaciones", img: pf("104"), texto: "Viñedos, muelles, miradores, cabañas y cada lugar donde fuimos felices." },
    { titulo: "Banda sonora", img: pf("158"), texto: M.canciones.join(" · ") },
    { titulo: "Escenas eliminadas", img: pf("089"), texto: "Hay escenas que solo existen para nosotros. Y así se quedan." }
  ];

  /* 7. TEMPORADA FINAL */
  const final = {
    titulo: "El Final: Tu Turno",
    sinopsis: "Después de 12 películas y 3 series, la protagonista toma la palabra. En este final, tú escribes el guion.",
    imagen: F.final,
    preguntas: [
      "¿Cuál es tu película o serie favorita de este regalo y por qué?",
      "¿Cuál es tu recuerdo favorito de estos 9 años?",
      "¿Qué te gustaría que viviéramos juntos este año?",
      "¿Cómo te imaginas nuestra boda?",
      "Escribe algo que quieras decirme."
    ],
    carta: (r) =>
`Yazmin Andrea:

Llegaste al final del catálogo, pero no de nuestra historia.

Dices que tu título favorito es "${r[0]}". El mío es cualquiera en el que sales tú.

Tu recuerdo favorito de estos 9 años: ${r[1]}. Lo guardo conmigo.

Lo que quieres que vivamos este año: ${r[2]}. Trato hecho.
Y nuestra boda, como la imaginas: ${r[3]}. Ahí te espero.

${P.mensajeFinal}

Con todo mi corazón,
Quien te ama`
  };

  /* 8. CRÉDITOS Y POST-CRÉDITOS */
  const creditos = [
    ["Una producción original de", "Quien te ama"],
    ["Protagonizada por", "Yazmin Andrea"],
    ["Reparto", "Nuestra familia"],
    ["Dirección", "Quien te ama"],
    ["Guion", "9 años escritos con el corazón"],
    ["Banda sonora", M.canciones.join(" · ")],
    ["Locaciones", "Cada lugar donde fuimos felices"],
    ["Efectos especiales", "Tu sonrisa"],
    ["Iluminación", "Tu mirada"],
    ["Dobles de riesgo", "Ninguno. Todo lo que sentimos es real."],
    ["Agradecimientos especiales", "A ti, Yazmin Andrea, por estos 9 años y por nuestra familia."],
    ["", "Ningún corazón fue dañado durante la filmación de estas películas y series."],
    ["", `© ${new Date().getFullYear()} Para Yazmin Andrea. Todos los derechos reservados (para nosotros).`]
  ];

  const postCreditos = {
    imagen: F.postCreditos,
    etiqueta: "ESCENA POST-CRÉDITOS",
    texto: "Yazmin Andrea… nuestra historia acaba de ser renovada por muchas temporadas más.",
    anuncio: "Nueva temporada",
    subtitulo: "Próximamente: nuestra boda y toda una vida juntos.",
    sorpresa: "Eres la persona que amo. Hoy y siempre. ❤️"
  };

  // Paquete de $199: los 7 juegos van como retos dentro de las películas; sin arcade
  const arcades = [];

  return { pareja: P, fotos: F, media: M, acceso, notificacion, sitio, temporadas, extras, final, creditos, postCreditos, arcades };
})();
