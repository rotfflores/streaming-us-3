/* Pedido independiente de Samantha · Paquete 149. */
window.TDN = (() => {
  const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
  const portada=n=>`assets/fotos/portada-${String(n).padStart(2,'0')}.webp`;
  const ph=(n,...texto)=>({img:foto(n),texto});
  const paisaje=(n,...texto)=>({img:`assets/ambiente/${n}.webp`,texto});
  const clip=(n,...texto)=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}-poster.webp`,texto});
  const canciones=[
    ['A Thousand Years — Christina Perri','a-thousand-years.mp3'],
    ['Just the Way You Are — Bruno Mars','bruno-mars.mp3'],
    ['Can’t Help Falling in Love — Elvis Presley','elvis.mp3'],
    ['Lover — Taylor Swift','lover.mp3'],
    ['you! — LANY','you.mp3']
  ];
  const banda=i=>({cancion:canciones[i][0],musica:'assets/audio/'+canciones[i][1]});
  const carta=`Samantha, mi amor:

Hoy quiero detenerme un momento y darte las gracias por estos dos años que llevamos juntos. Al mirar nuestras fotos, pienso en lo afortunado que soy por poder compartir contigo tantos instantes que hoy forman parte de nuestra historia.

Gracias por tu compañía, por las sonrisas que hemos guardado y por dejarme ser parte de tu vida. Por cada abrazo, cada paseo y cada momento en el que estar contigo ha sido lo más bonito del día. Este regalo es una manera de volver a mirarnos y decirte cuánto significas para mí.

Hace un par de semanas me regalaste un sí que nunca voy a olvidar: aceptaste ser mi esposa. Gracias por confiar en nosotros y por querer dar este paso conmigo. Me emociona pensar en la vida que vamos a construir y en todo lo que todavía podremos compartir.

Ese sí es también una invitación a cuidar lo nuestro cada día. Quiero escucharte con atención, hablar contigo con cariño y hacer espacio para lo que sientes. Quiero celebrar tus alegrías, acompañarte cuando algo te preocupe y recordar que tus sueños también merecen tiempo y cuidado.

Sueño con seguir conociendo lugares a tu lado, guardar más fotos y encontrar siempre un momento para nosotros. Y también sueño con las cosas sencillas: conversar sin prisa, reírnos juntos y sentir que podemos contar el uno con el otro.

No puedo adivinar cómo será cada día de nuestra próxima etapa. Lo que sí quiero es caminarla contigo con respeto, paciencia y ganas de aprender. Que nuestras promesas se conviertan en gestos, en tiempo compartido y en decisiones que cuiden este amor.

Gracias por estos dos años, Samantha. Gracias por aceptar ser mi esposa y por abrir conmigo un capítulo que me llena de ilusión. Hoy celebro lo que hemos vivido y todo lo que deseo seguir construyendo a tu lado.

Te amo. Qué bonito que seas tú.

Con todo mi amor,
Tu futuro esposo`;
  const pareja={nombreA:'Tu futuro esposo',nombreB:'Samantha',apodos:['Samantha','Mi amor'],apodo:'Samantha',fechaInicio:'',anioInicio:null,anios:2,aniosManual:2,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:canciones[0][0],artista:'Christina Perri',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Cuidar nuestro amor cada día','Compartir nuevas aventuras','Construir nuestra próxima etapa juntos'],mensajeFinal:carta};
  const fotos={hero:portada(16),perfilB:foto(4),perfilPareja:foto(21),t0:foto(16),t1:foto(1),t2:foto(7),t3:foto(11),t4:foto(14),t5:foto(10),t6:foto(18),t7:foto(23),final:portada(18),puzzle:foto(21),puzzle2:foto(16),postCreditos:foto(23)};
  const quiz={tipo:'quiz',titulo:'Nuestro nuevo capítulo',pregunta:'¿Qué celebramos en esta historia, Samantha?',opciones:['Dos años juntos y nuestro compromiso','Nuestro décimo aniversario de bodas','Una despedida'],correcta:0,ok:'Dos años juntos y un sí que abre una nueva etapa.'};
  const puzzle={tipo:'puzzle',titulo:'Juntos, pieza a pieza',imagen:foto(21),ok:'Qué bonito vernos juntos una vez más.'};
  const memory={tipo:'memory',titulo:'Recuerdos de los dos',pares:[foto(1),foto(5),foto(7),foto(11),foto(16),foto(21)],ok:'Cada pareja de fotos guarda un instante nuestro.'};
  const episodio=(titulo,escenas,interaccion=null)=>({titulo,descripcion:titulo,duracion:84,escenas,interaccion,recompensa:''});
  const creditos=i=>[['Para','Samantha'],['Con todo mi amor','Tu futuro esposo'],['Celebramos','Dos años juntos y nuestro compromiso'],['Banda sonora',canciones[i][0]]];
  const pelicula=(num,titulo,n,i,sinopsis,escenas,interaccion=null)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),...banda(i),sinopsis,top10:num<3,creditos:creditos(i),episodios:[episodio(titulo,escenas,interaccion)]});
  const temporadas=[
    pelicula(0,'Dos años y un sí para siempre',16,0,'Samantha: gracias por estos dos años y por aceptar ser mi esposa. Esta historia celebra lo que somos y lo que viene.',[
      ph(1,'Samantha, esta historia','está hecha para ti.'),
      ph(5,'Quiero agradecerte','estos dos años juntos.'),
      ph(4,'Por los momentos compartidos','y por tu compañía.'),
      clip('olas','Hoy miro lo que hemos vivido','con muchísimo cariño.'),
      ph(16,'Y recuerdo ese sí de hace unas semanas:','aceptaste ser mi esposa.'),
      ph(18,'Gracias por confiar en nosotros','y querer dar este paso conmigo.'),
      ph(21,'Qué bonito compartir esta historia.','Qué bonito que seas tú.')],quiz),
    pelicula(1,'Así, tal como eres',4,1,'Una dedicatoria a Samantha, a su sonrisa y a la alegría de compartir la vida con ella.',[
      ph(4,'Hay una sonrisa que siempre','quiero volver a mirar: la tuya.'),
      ph(1,'Me encanta que seas tú','quien aparece a mi lado.'),
      ph(9,'En las fotos más sencillas','también encuentro algo extraordinario.'),
      paisaje('mar','A veces basta detenerme un momento','para agradecer que estés en mi vida.'),
      ph(12,'No necesito esperar una gran ocasión','para recordarte cuánto te quiero.'),
      ph(11,'Quiero seguir encontrando detalles','que te hagan sentir querida.'),
      ph(5,'Samantha, gracias por ser tú.','Te amo, tal como eres.')]),
    pelicula(2,'A tu lado, el mundo',6,2,'Paseos, mar y paisajes que guardaron un lugar para los dos en nuestro álbum.',[
      ph(6,'Hay fotos que guardan un paisaje.','Las nuestras también guardan un nosotros.'),
      ph(7,'Me gusta volver a vernos','compartiendo el mismo horizonte.'),
      ph(11,'Encontrar un lugar bonito','y disfrutarlo contigo.'),
      clip('olas','Sueño con más caminos,','más vistas y más tiempo juntos.'),
      ph(14,'Y con seguir deteniéndonos','para guardar una foto de los dos.'),
      ph(15,'Porque cada recuerdo compartido','tiene un valor muy nuestro.'),
      ph(21,'Donde sea que vayamos después,','quiero disfrutar el camino contigo.')],puzzle),
    pelicula(3,'Gracias por tanto',5,4,'Lo que quiero agradecerte y las pequeñas formas en que deseo cuidar nuestro amor.',[
      ph(5,'Gracias por compartir','estos dos años conmigo.'),
      ph(3,'Por los ratos en que podemos','disfrutar de estar cerca.'),
      ph(8,'Por las sonrisas que quedaron','guardadas en nuestras fotos.'),
      paisaje('atardecer','Quiero que mi agradecimiento','se convierta también en acciones.'),
      ph(13,'En escucharte con atención','y hablarte con cariño.'),
      ph(10,'En buscar tiempo para nosotros','y cuidar los detalles.'),
      ph(23,'Gracias por formar parte de mi vida.','Quiero que siempre lo sientas.')]),
    pelicula(4,'El sí que cambió el futuro',18,0,'Hace un par de semanas aceptaste ser mi esposa. Este capítulo vuelve a la emoción de ese nuevo comienzo.',[
      ph(14,'Entre todos nuestros recuerdos,','hay uno que abre una nueva etapa.'),
      ph(15,'Hace un par de semanas,','aceptaste ser mi esposa.'),
      ph(18,'Gracias por ese sí, Samantha.','Por querer compartir lo que viene conmigo.'),
      ph(16,'Miro ese anillo','y me llena de ilusión nuestro futuro.'),
      clip('atardecer','Quiero cuidar la confianza','con la que dimos este paso.'),
      ph(17,'Y que nuestras promesas','se noten en nuestros días.'),
      ph(19,'Qué alegría pensar','que seguiremos escribiendo esta historia.')]),
    pelicula(5,'Nuestro álbum favorito',10,1,'Un recorrido por las fotos que nos devuelven a instantes felices y ganas de seguir sumando recuerdos.',[
      ph(2,'Este álbum tiene algo','que lo vuelve mi favorito: estamos los dos.'),
      ph(8,'Hay luces que hacen brillar','un momento compartido.'),
      ph(10,'Y una foto que guarda','la alegría de estar juntos.'),
      ph(12,'Hay abrazos que quisiera','poder guardar para siempre.'),
      ph(20,'Rincones a los que estas imágenes','nos permiten volver.'),
      ph(22,'Un beso, una sonrisa,','un instante que ya es nuestro.'),
      ph(23,'Quiero que este álbum siga creciendo.','Todavía nos quedan tantas fotos.')],memory),
    pelicula(6,'Lo que quiero cuidar',21,3,'Respeto, escucha y tiempo compartido: lo que deseo llevar a nuestra próxima etapa.',[
      ph(21,'Pensar en nuestro futuro','también es pensar en cómo cuidarnos.'),
      ph(4,'Quiero escucharte de verdad,','con atención y sin prisa.'),
      paisaje('cielo','Alegrarme por tus sueños','y compartir contigo los míos.'),
      ph(13,'Hablar con cariño','incluso cuando pensemos distinto.'),
      ph(9,'Encontrar un momento para nosotros','en medio de los días ocupados.'),
      ph(17,'Recordar que lo que construimos','merece respeto y cuidado.'),
      ph(18,'Que el amor se vea en mis actos.','Eso quiero ofrecerte, Samantha.')]),
    pelicula(7,'Lo que viene, contigo',23,4,'Nuevos recuerdos, planes compartidos y la ilusión de construir nuestra vida juntos.',[
      ph(19,'Nuestra historia tiene','un capítulo nuevo por delante.'),
      clip('atardecer','Sueño con descubrir más lugares','y disfrutar nuevos paisajes contigo.'),
      ph(11,'Con brindar por nuestras alegrías','y celebrar cada pequeño paso.'),
      ph(3,'También con días sencillos,','de esos que se disfrutan sin grandes planes.'),
      ph(16,'Con seguir cuidando el sí','que hoy nos llena de ilusión.'),
      ph(22,'Gracias por estos dos años.','Gracias por aceptar ser mi esposa.'),
      ph(23,'Lo que viene, lo quiero contigo.','Te amo, Samantha.')])
  ];
  const serie=(num,titulo,n,i,sinopsis,episodios)=>({num,tipo:'serie',titulo,anio:2026,clasificacion:'TP',imagen:portada(n),...banda(i),sinopsis,creditos:creditos(i),episodios:episodios.map(([t,e])=>episodio(t,e))});
  temporadas.push(
    serie(8,'Dos años en nuestros recuerdos',7,2,'Tres capítulos para volver a nuestras fotografías, agradecer la compañía y seguir llenando el álbum.',[
      ['Las sonrisas que guardamos',[
        ph(1,'Una foto puede guardar','la alegría de estar juntos.'),ph(2,'Me gusta detenerme','en esos instantes de los dos.'),ph(4,'Encontrar tu sonrisa','y recordar cuánto te quiero.'),paisaje('mar','Estos dos años merecen','un momento para celebrarlos.'),ph(5,'Con cariño, con gratitud','y con ganas de seguir compartiendo.'),ph(12,'Samantha, qué bonito','tener recuerdos contigo.')]],
      ['El mundo en una foto',[
        ph(6,'Nuestros paseos también viven','en estas imágenes.'),ph(7,'El mar al fondo','y los dos compartiendo la vista.'),ph(9,'Una parada para acercarnos','y guardar otra foto.'),clip('olas','Quiero seguir disfrutando','esos momentos contigo.'),ph(10,'Llevarnos una sonrisa','de cada lugar que compartamos.'),ph(11,'Y recordar que la compañía','es parte de lo que hace bonito el camino.')]],
      ['Un álbum que sigue abierto',[
        ph(8,'Hay noches que quedaron','guardadas entre luces.'),ph(13,'Hay abrazos','que viven en una fotografía.'),ph(20,'Y rincones que ya tienen','un lugar en nuestro álbum.'),ph(22,'Me alegra que podamos','volver a mirarlos juntos.'),ph(21,'Gracias por cada instante','que hemos compartido.'),ph(23,'Este álbum sigue abierto.','Vamos a llenarlo de vida.')]]
    ]),
    serie(9,'Nuestro próximo capítulo',18,3,'Tres episodios sobre el compromiso, el cuidado cotidiano y los sueños que deseo compartir contigo.',[
      ['Gracias por decir que sí',[
        ph(14,'Hace un par de semanas','nuestra historia abrió otra puerta.'),ph(15,'Aceptaste ser mi esposa','y me llenaste de ilusión.'),ph(16,'Gracias por querer','dar este paso conmigo.'),clip('atardecer','Quiero honrar tu confianza','cuidando lo que somos.'),ph(18,'Y llevar esta emoción','a las cosas pequeñas de cada día.'),ph(19,'Samantha, me hace feliz','imaginar nuestro futuro juntos.')]],
      ['Elegirnos en lo cotidiano',[
        ph(4,'Quiero saber cómo estuvo tu día','y compartirte el mío.'),ph(5,'Encontrar tiempo para escucharnos','y estar presentes.'),paisaje('cielo','Que nuestros sueños tengan','espacio para crecer.'),ph(9,'Que sepamos hablarnos','con paciencia y con cariño.'),ph(17,'Y que cada nuevo paso','nos recuerde que somos un equipo.'),ph(21,'Quiero seguir eligiéndote','también en los días sencillos.')]],
      ['La vida que deseo contigo',[
        ph(11,'Sueño con nuevas aventuras','y motivos para celebrar.'),ph(3,'Con momentos tranquilos','y conversaciones sin prisa.'),clip('olas','Con más caminos compartidos','y recuerdos por guardar.'),ph(16,'Con cuidar este compromiso','con respeto y con amor.'),ph(22,'Gracias por estos dos años','y por el sí que nos trajo hasta aquí.'),ph(23,'Nuestra historia continúa, Samantha.','Lo mejor de imaginarla es hacerlo contigo.')]]
    ])
  );
  return {
    pareja,fotos,temporadas,arcades:[],
    media:{intro:'assets/audio/intro.mp3',temporadas:canciones.map(x=>'assets/audio/'+x[1]),canciones:canciones.map(x=>x[0]),musica:'',videoFinal:'assets/video/nuestros-recuerdos.mp4',audioRemitente:''},
    acceso:{demo:false,password:'samantha',pistaPassword:'Tu nombre, en minúsculas.',estreno:''},
    notificacion:{whatsapp:'525547936582',email:'',endpoint:''},
    sitio:{url:'https://streaming-us-3.rotfstudio.com/samantha/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Dos años de amor y un nuevo comienzo',heroTag:'HECHO PARA SAMANTHA',heroTop:'Dos años y un sí para siempre',titulo:'Dos años y un sí para siempre',sinopsis:'Samantha: gracias por estos dos años juntos y por aceptar ser mi esposa hace un par de semanas. Ocho películas y dos series para celebrar nuestros recuerdos y la vida que deseo construir contigo.',generos:['Romance','Nuestros recuerdos','Un nuevo capítulo'],filaRecomendada:'Dos años y un sí para siempre'},
    extras:[
      {titulo:'Para ti, Samantha',img:foto(4),texto:'Una dedicatoria para agradecer nuestros dos años juntos y celebrar el compromiso que nos llena de ilusión.'},
      {titulo:'El sí más bonito',img:foto(16),texto:'Hace un par de semanas aceptaste ser mi esposa. Gracias por querer dar este paso conmigo.'},
      {titulo:'Lo que deseo contigo',img:foto(21),texto:'Cuidar lo nuestro, escucharnos con cariño y compartir nuevos recuerdos.'},
      {titulo:'Nuestra banda sonora',img:foto(11),texto:canciones.map(x=>x[0]).join(' · ')}
    ],
    final:{titulo:'Samantha, gracias por este sí',sinopsis:'Antes de leer tu carta, cuéntame qué recuerdos y sueños quieres llevar a nuestro próximo capítulo.',imagen:portada(18),preguntas:['¿Qué recuerdo de estos dos años te hace sonreír más?','¿Qué sentiste cuando decidimos dar este nuevo paso juntos?','¿Qué detalle te hace sentir más querida?','¿Qué aventura te gustaría compartir conmigo?','¿Qué sueño quieres que cuidemos en nuestra próxima etapa?'],carta:()=>carta},
    creditos:[['Para','Samantha'],['Con todo mi amor','Tu futuro esposo'],['Nuestra historia','Dos años juntos y un compromiso reciente'],['Fotografías','Recuerdos proporcionados para esta dedicatoria'],['Montaje final','Creado con nuestras fotografías'],['Banda sonora',canciones.map(x=>x[0]).join(' · ')],['Paisajes de ambiente','Unsplash · Imágenes simbólicas'],['Clips de ambiente','Peter Fowler / Pexels · Pixabay / Pexels'],['','Gracias por estos dos años. Gracias por aceptar ser mi esposa.']],
    postCreditos:{imagen:portada(23),etiqueta:'NUESTRA HISTORIA CONTINÚA',texto:'Samantha, qué bonito que seas tú.',anuncio:'Lo que viene, contigo',subtitulo:'Con respeto, cariño y muchas ganas de seguir juntos.',sorpresa:'Te amo. — Tu futuro esposo ♡'}
  };
})();
