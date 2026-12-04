window.TDN = (() => {
  const photo = n => `assets/fotos/foto-${String(n).padStart(2,"0")}.webp`;
  const cover = n => `assets/fotos/portada-${String(n).padStart(2,"0")}.webp`;
  const song = n => ({ musica:`assets/audio/${["ordinary","luna","photograph"][n]}-climax.mp3`, cancion:["Ordinary — Alex Warren","Luna — Zoé (versión coral)","Photograph — Ed Sheeran"][n] });
  const P = { nombreA:"Freddy", nombreB:"Cristopher", apodos:["Cristopher"], apodo:"Cristopher", fechaInicio:"2026-10-23", anioInicio:2026, anios:0, fechaClave:"23102026", ciudad:"Nuestra historia", primeraCita:"Dos citas antes de nuestro sí", cancion:"Ordinary", artista:"Alex Warren", viajes:[], dificiles:["La distancia y los horarios de trabajo"], gustosB:[], suenos:["Encontrar más tiempo para vernos","Acompañarnos en nuestras metas","Seguir construyendo nuestra relación"], mensajeFinal:"Cristopher, gracias por el cariño que me das. Aunque mi trabajo me lleve fuera de la ciudad, lo que siento por ti sigue aquí. Quiero que cuidemos esto tan bonito que empezó entre nosotros, con paciencia, respeto y muchas ganas de volver a vernos. Te amo. — Freddy" };
  const F = {hero:cover(2),perfilB:"assets/fotos/perfil-cristopher.webp",perfilPareja:"assets/fotos/perfil-pareja.webp",t0:photo(1),t1:photo(2),t2:photo(3),t3:photo(4),t4:photo(6),t5:photo(7),t6:photo(8),t7:photo(5),final:cover(7),puzzle:photo(2),postCreditos:cover(4)};
  const pic=(n,a,b)=>({img:photo(n),texto:[a,b]});
  const mood=(name,a,b)=>({img:`assets/ambiente/${name}.webp`,texto:[a,b]});
  const clip=(name,a,b)=>({img:`assets/ambiente/${name}.webp`,video:`assets/ambiente/${name}.mp4`,texto:[a,b],ambiente:true});
  const personal=(a,b)=>({img:"assets/fotos/video.webp",video:"assets/video/nuestro-recuerdo.mp4",texto:[a,b]});
  const credits = [["Protagonistas","Freddy y Cristopher"],["Nuestra fecha","23 de octubre de 2026"],["De Freddy para","Cristopher"],["Guion","El cariño que estamos construyendo"]];
  const ep=(titulo,descripcion,escenas,duracion=88)=>({titulo,descripcion,escenas,duracion,recompensa:"Otro recuerdo para guardar contigo."});
  const movie=(num,titulo,sinopsis,n,musica,escenas)=>({num,tipo:"pelicula",titulo,sinopsis,imagen:cover(n),anio:2026,clasificacion:"TP",top10:true,...song(musica),creditos:credits,episodios:[ep(titulo,sinopsis,escenas)]});
  const temporadas = [
    movie(0,"Dos citas y un sí","La atracción se convirtió en cariño. El 23 de octubre de 2026 decidimos comenzar nuestra relación.",2,0,[
      pic(1,"Antes de nuestra fecha hubo dos citas.","Y entre nosotros empezó a pasar algo muy bonito."),
      pic(2,"No fue solamente la atracción.","También fue ese cariño que nos hizo querer volver a vernos."),
      clip("horizonte","A veces una historia empieza así:","con ganas de conocer un poco más a la otra persona."),
      pic(3,"Lo que sentimos fue creciendo.","Hasta que quisimos darle un nombre a lo nuestro."),
      pic(4,"23 de octubre de 2026.","El día en que decidimos formalizar nuestra relación."),
      pic(8,"Ese sí fue el comienzo.","Lo que viene lo iremos construyendo los dos."),
      personal("Hoy tenemos recuerdos que ya son nuestros.","Y muchas ganas de seguir sumando momentos."),
      pic(2,"Cristopher, qué bonito que nos elegimos.","Con cariño, Freddy.")
    ]),
    movie(1,"Volver a verte","Mi trabajo me lleva fuera de la ciudad. Aun con poco tiempo para vernos, el cariño sigue encontrando su lugar.",7,1,[
      pic(6,"Soy policía y trabajo fuera de la ciudad.","Por eso no siempre podemos vernos tanto como quisiera."),
      clip("olas","Hay días en que la distancia pesa.","Y en los que me gustaría tenerte cerquita."),
      pic(1,"Tú sigues con tu vida en la universidad.","Yo con el trabajo, pensando en nuestro próximo encuentro."),
      mood("atardecer","Nuestros horarios no siempre coinciden.","Quiero que el cariño encuentre espacio entre ellos."),
      pic(7,"Nos vemos poco, pero lo que siento importa mucho.","No se mide por la cantidad de días juntos."),
      pic(3,"Gracias por el cariño que hay entre nosotros.","Me hace ilusión seguir cuidándolo contigo."),
      clip("horizonte","Quiero que encontremos más ratitos para nosotros.","Con paciencia y ganas de acercarnos."),
      pic(4,"Mientras llega el próximo encuentro,", "me quedo con lo bonito que ya estamos viviendo.")
    ]),
    movie(2,"Nuestra manera de querernos","Tenemos una gran diferencia de edades y nos llevamos muy bien. Esta película celebra el respeto, el cariño y lo que sentimos.",4,0,[
      pic(3,"Entre nosotros hay una diferencia de edades.","Y también hay una conexión que nos ha acercado."),
      pic(8,"Nos llevamos muy bien.","Me gusta todo ese cariño que ha ido creciendo."),
      mood("cielo","Cada uno tiene su camino y su momento.","Quiero conocerte y respetar el tuyo."),
      pic(1,"Tu universidad y mi trabajo son parte de nuestras vidas.","Me ilusiona que también haya espacio para nosotros."),
      pic(2,"No hace falta que seamos iguales.","Quiero que podamos escucharnos y comprendernos."),
      clip("olas","Para lo que viene deseo paciencia.","Y libertad para hablar de lo que sentimos."),
      pic(6,"Nos hemos encariñado y enamorado.","Eso es lo que hoy quiero celebrar contigo."),
      pic(7,"Cristopher, me alegra que estés en mi vida.","Quiero seguir conociéndote, sin dejar de cuidarnos.")
    ]),
    movie(3,"Lo bonito de nosotros","Nuestros recuerdos, el agradecimiento por encontrarnos y las ganas de seguir escribiendo esta historia.",8,2,[
      pic(2,"Estas fotos guardan algo muy nuestro.","La manera en que hemos ido acercándonos."),
      pic(4,"Hay recuerdos que me hacen sonreír.","Porque en ellos estás tú, conmigo."),
      pic(5,"A veces basta una imagen para volver a sentir.","Y acordarme de lo bonito que estamos viviendo."),
      personal("También tenemos momentos que se mueven.","Pedacitos de nuestra historia para volver a mirar."),
      pic(6,"Gracias por coincidir conmigo, Cristopher.","Por el cariño que ha nacido entre los dos."),
      pic(7,"No sé cada detalle de lo que vendrá.","Sí sé que quiero seguir construyendo contigo."),
      clip("horizonte","Mi deseo es que haya más encuentros.","Más confianza, más conversaciones, más nosotros."),
      pic(8,"Desde aquel 23 de octubre hay una historia nueva.","Y me hace feliz que la estemos viviendo juntos.")
    ]),
    {num:4,tipo:"serie",titulo:"A nuestro ritmo",anio:2026,clasificacion:"TP",imagen:cover(7),top10:true,...song(1),creditos:credits,
      sinopsis:"Tres capítulos sobre lo que comenzó, lo que sentimos y lo que deseamos construir: sin prisa, con cariño y juntos.",
      episodios:[
        {...ep("El comienzo","Dos citas y una fecha que ya es nuestra.",[
          pic(1,"Primero fueron dos citas.","Después, las ganas de seguir conociéndonos."),
          pic(3,"La atracción nos acercó.","El cariño nos hizo querer comenzar algo juntos."),
          mood("atardecer","23 de octubre de 2026.","Una fecha para guardar en nuestra historia."),
          pic(2,"Decidimos formalizar la relación.","Y empezar a escribir nuestro primer capítulo."),
          personal("Esto que ves son nuestros recuerdos.","Pequeños momentos de algo que sigue creciendo."),
          pic(4,"Cristopher, qué bonito este comienzo.","Quiero disfrutar contigo lo que estamos viviendo.")
        ],66),...song(0)},
        {...ep("Querernos a la distancia","El trabajo, la universidad y las ganas de vernos.",[
          pic(6,"A veces el trabajo me lleva lejos.","Y toca esperar un poco más para volver a verte."),
          clip("olas","En medio de esa espera, pienso en nosotros.","En el cariño que quiero seguir cuidando."),
          pic(1,"Tú estudias; yo cumplo con mi trabajo.","Deseo que podamos acompañarnos en nuestros caminos."),
          pic(8,"Quiero escucharte cuando podamos hablar.","Y encontrar momentos para contarte también de mí."),
          mood("cielo","No siempre será fácil acomodar los horarios.","Me gustaría que lo intentemos con paciencia."),
          pic(7,"Porque volver a verte me hace ilusión.","Y porque esto bonito merece nuestro cuidado.")
        ],66),...song(1)},
        {...ep("Lo que quiero contigo","Deseos para los próximos capítulos de nuestra relación.",[
          pic(3,"Quiero que nos sigamos conociendo.","Que podamos hablar con confianza, siendo nosotros mismos."),
          pic(4,"Quiero que encontremos más tiempo juntos.","Y que disfrutemos cada oportunidad de vernos."),
          clip("horizonte","Deseo acompañarte en tus metas.","Que cada uno pueda crecer, sintiendo el apoyo del otro."),
          pic(6,"Me gustaría que sigamos sumando recuerdos.","Sin prisa por convertirlos en una historia perfecta."),
          pic(2,"Gracias por el cariño que compartimos.","Por esta relación que apenas empieza a florecer."),
          pic(7,"Cristopher, quiero seguir escribiendo contigo.","Con amor, Freddy.")
        ],66),...song(2)}
      ]}
  ];
  return {
    pareja:P,fotos:F,temporadas,arcades:["memory"],
    media:{intro:"assets/audio/intro.mp3",musica:song(0).musica,temporadas:[song(0).musica,song(1).musica,song(2).musica,song(2).musica],canciones:[song(0).cancion,song(1).cancion,song(2).cancion],videoFinal:"assets/video/nuestro-capitulo.mp4",audioRemitente:""},
    acceso:{demo:false,cualquierClave:false,password:"231026",pistaPassword:"Nuestra fecha, en seis números: día, mes y año.",estreno:""},
    notificacion:{whatsapp:"528131983947",email:"",endpoint:""},
    sitio:{url:"https://streaming-us-3.rotfstudio.com/freddy-cristopher/",coincidencia:100,clasificacion:"TP",clasificacionTexto:"Una historia de amor y cariño",heroTag:"SOLO PARA TI",heroTop:"Freddy y Cristopher · Desde el 23 de octubre de 2026",sinopsis:"Dos citas, una conexión y un sí. Cristopher, preparé este espacio para celebrar lo que estamos viviendo, incluso cuando mi trabajo nos mantiene lejos. Cuatro películas y una serie de nuestra historia. Con amor, Freddy.",estrenoTexto:"4 películas y 1 serie de Freddy y Cristopher",generos:["Romance","Nuestra historia","Para Cristopher"],filaRecomendada:"Dos citas y un sí"},
    extras:[{titulo:"Nuestra fecha",img:photo(2),texto:"23 de octubre de 2026. Después de dos citas, decidimos formalizar nuestra relación."},{titulo:"Nuestra banda sonora",img:photo(8),texto:"Ordinary, Luna y Photograph: tres canciones para acompañar lo que siento por ti."},{titulo:"Un deseo para nosotros",img:photo(7),texto:"Encontrar más tiempo para vernos y seguir creciendo con cariño, confianza y respeto."}],
    final:{titulo:"Cristopher, ahora tú",sinopsis:"Esta historia la estamos viviendo los dos. Cinco preguntas, una carta para ti y un video con nuestros recuerdos.",imagen:cover(2),preguntas:["¿Qué recuerdo de nuestras primeras citas te hace sonreír?","¿Qué es lo que más te gusta de lo que estamos construyendo?","¿Cómo te gustaría que cuidemos nuestra relación cuando estamos lejos?","¿Qué te gustaría que vivamos juntos en nuestro próximo encuentro?","¿Qué quisieras decirle a Freddy para los siguientes capítulos?"],carta:r=>`Cristopher:\n\nEl 23 de octubre de 2026 decidimos comenzar algo muy bonito. Antes hubo dos citas y una conexión que se fue convirtiendo en cariño y amor.\n\nTu recuerdo de nuestras citas: ${r[0]}. Me alegra guardar esta parte de nuestra historia contigo.\n\nLo que te gusta de nosotros: ${r[1]}. Quiero seguir escuchándote y conociendo lo que sientes.\n\nPara cuidarnos a la distancia, me dices: ${r[2]}. Deseo que encontremos nuestra manera de acompañarnos, entre tu universidad y mi trabajo.\n\nPara nuestro próximo encuentro imaginas: ${r[3]}. Qué bonito tener algo más que esperar contigo.\n\nY me compartes esto: ${r[4]}. Gracias por abrirme tu corazón.\n\n${P.mensajeFinal}\n\nCon amor,\nFreddy`},
    creditos:[...credits,["Banda sonora","Alex Warren · Zoé (versión coral) · Ed Sheeran"],["Agradecimiento","A ti, Cristopher, por ser parte de esta historia"],["","Nuestro capítulo apenas comienza."]],
    postCreditos:{imagen:cover(4),etiqueta:"NUESTRO PRÓXIMO CAPÍTULO",texto:"Cristopher, todavía nos quedan muchos momentos por vivir.",anuncio:"Continuará… contigo",subtitulo:"A nuestro ritmo, con cariño y ganas de vernos.",sorpresa:"Mi deseo: más tiempo juntos y más recuerdos nuestros. Con amor, Freddy."}
  };
})();
