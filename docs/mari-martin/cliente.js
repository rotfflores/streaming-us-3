(() => {
 const c=window.TDN;
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const ambiente=n=>`assets/ambiente/${n}.webp`;
 const v=n=>({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
 const sol={img:'assets/ambiente/atardecer.mp4',poster:ambiente('atardecer')};
 const mar={img:'assets/ambiente/olas.mp4',poster:ambiente('olas')};
 const tracks=window.MARI_TRACKS;
 c.pareja={nombreA:'Mari',nombreB:'Martin',nombreCompletoA:'Mari',nombreCompletoB:'Martin',apodos:['Martin'],apodo:'Martin',fechaInicio:'',fechaCodigo:'',anioInicio:'',anios:0,aniosManual:0,ciudad:'',primeraCita:'',viajes:[],dificiles:[],gustosB:[],anecdota:'',culpableAnecdota:2,suenos:['Compartir más tiempo de calidad','Escucharnos y cuidar el cariño','Dar espacio a nuestros sueños'],mensajeFinal:'Martin, este regalo es una forma de decirte cuánto cariño hay para ti. — Mari'};
 c.fotos={hero:'assets/fotos/hero.webp',perfilB:foto(19),perfilPareja:foto(20),t0:foto(2),t1:foto(5),t2:foto(6),t3:foto(20),t4:foto(18),t5:foto(7),t6:foto(16),t7:foto(25),final:foto(22),puzzle:foto(20),puzzle2:foto(17),postCreditos:foto(25)};
 c.media={intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/momento-01.mp4',audioRemitente:''};
 c.acceso={demo:false,password:'martin',pistaPassword:'Tu nombre, en minúsculas.',estreno:''};
 c.notificacion={whatsapp:'523132293473',email:'',endpoint:''};
 c.sitio={titulo:'Contigo, Martin',url:'https://streaming-us-3.rotfstudio.com/mari-martin/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, recuerdos y música',heroTag:'UN REGALO DE MARI',heroTop:'Martin, esta dedicatoria es para ti',sinopsis:'Hay fotografías que dan ganas de volver a mirar y canciones que ayudan a decir lo que sentimos. Mari reúne aquí su cariño para Martin: ocho películas, dos series y muchas ganas de seguir compartiendo.',generos:['Para Martin','Con cariño','Nuestros momentos'],filaRecomendada:'Lo que me gusta compartir contigo'};
 const escenas=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),texto}:typeof m==='string'?{img:ambiente(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:96,musica:tracks[track].src,cancion:tracks[track].titulo,escenas:escenas(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:tracks[track].src,cancion:tracks[track].titulo,top10:num<5,sinopsis,creditos:[['Para','Martin'],['De','Mari'],['Banda sonora',tracks[track].titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Qué bonito tenerte en mi vida',2,0,'Una dedicatoria para Martin: lo que despierta una sonrisa, una canción y las ganas de estar cerca.',[
 [2,'Martin, quise hacerte un regalo','que pudieras volver a abrir cuando quisieras.'],
 [5,'Elegí nuestras fotografías','y las canciones que quería compartir contigo.'],
 [17,'Hay algo que me gusta de mirarnos así:','la cercanía que cabe en una sola imagen.'],
 [v(1),'A veces una foto se queda corta.','También quería guardar el movimiento.'],
 [12,'Esta película tiene un motivo muy sencillo:','decirte que eres especial para mí.'],
 ['rosas','Hay cariño detrás de cada detalle.','Hasta de las palabras que cuesta encontrar.'],
 [22,'No necesito una fecha señalada','para dedicarte un momento bonito.'],
 [20,'Hoy este espacio lleva tu nombre.','Con mucho cariño, Mari.']]),
 film(1,'Lo nuestro se guarda aquí',5,2,'Una mirada al álbum de ambos y al valor de las cosas que solo quienes las comparten pueden explicar.',[
 [13,'Un álbum no cuenta todo.','Pero sí puede acercarnos a lo que importa.'],
 [3,'Nos guarda en una camiseta,','en una mirada y en una forma de sonreír.'],
 [6,'Me gusta que haya imágenes distintas.','Que no todas intenten verse perfectas.'],
 [v(2),'Estos segundos también tienen su lugar.','Son parte de lo que quise reunir para ti.'],
 [9,'Hay fotografías con más compañía.','El cariño también encuentra espacio ahí.'],
 ['horizonte','Hay cosas que no necesitan explicarse','para conservar su valor.'],
 [4,'Ojalá al volver a este álbum','encuentres algo que te haga sonreír.'],
 [17,'Yo quería guardar estas imágenes','y acompañarlas con unas palabras para ti.']]),
 film(2,'Gracias por estar',6,3,'Palabras de gratitud y una intención: que el cariño se sienta también en la manera de acompañarse.',[
 [6,'Martin, quiero detenerme un momento','en una palabra pequeña: gracias.'],
 [16,'Gracias por lo que tu presencia','significa para mí.'],
 [18,'Por los momentos que me dan ganas','de mirar otra vez nuestras fotografías.'],
 ['cielo','Quiero aprender a expresar el cariño','sin esperar a una ocasión especial.'],
 [v(3),'También con tiempo y atención.','Con la disposición de escuchar.'],
 [23,'Deseo que te sientas querido','en la manera en que me acerco a ti.'],
 [25,'Y que podamos decirnos con confianza','qué nos hace bien y qué necesitamos.'],
 [2,'Este regalo es una forma de empezar:','gracias, Martin, por estar en mi vida.']]),
 film(3,'Un futuro que me ilusiona',20,1,'Piano, fotografías y deseos para el camino: más tiempo, atención y espacio para los sueños de cada uno.',[
 [sol,'Cuando pienso en lo que viene,','me ilusionan las cosas que podemos cuidar.'],
 [20,'Hacernos tiempo para estar juntos.','Sin tener que llenar cada rato de planes.'],
 [10,'Escuchar lo que te gustaría lograr.','Conocer lo que hoy te hace ilusión.'],
 [8,'Poder contarte también mis sueños.','Y buscar la forma de apoyarnos.'],
 [mar,'Dejar espacio para el descanso.','Respirar cuando el día pida calma.'],
 [24,'Compartir el camino con atención,','sin dar por hecho que ya lo sabemos todo.'],
 [19,'Que haya motivos para celebrar','cada paso que nos acerque a lo que queremos.'],
 [25,'No es una lista de promesas.','Es lo que me gustaría construir contigo.']]),
 film(4,'Tu esfuerzo, mi gratitud',18,4,'La canción personalizada para Martin acompaña el agradecimiento de Mari por su esfuerzo y por la alegría de compartir la vida.',[
 [18,'Hay canciones que dan ganas','de dedicarle a alguien.'],
 [12,'Esta habla de ti, Martin.','De la alegría que encuentro a tu lado.'],
 [v(4),'Esta también tiene un lugar','entre las imágenes que elegí para ti.'],
 [22,'Quiero reconocer tu esfuerzo.','La dedicación con la que trabajas cada día.'],
 ['rosas','Deseo que tú también encuentres cuidado.','Que haya tiempo para descansar y disfrutar.'],
 [23,'Si alguna parte te emociona,','me gustaría saber qué te hizo sentir.'],
 [17,'Y si te dan ganas de volver a escucharla,','aquí estará para acompañarte.'],
 [2,'Esta canción y estas palabras','son para ti, Martin. — Mari']]),
 film(5,'Las luces de una noche',7,5,'El álbum nocturno: luces, retratos y el gusto de tener imágenes a las que regresar.',[
 [7,'Las fotos de noche tienen algo distinto.','Las luces se vuelven parte del recuerdo.'],
 [14,'El fondo cambia de color.','Nosotros encontramos dónde colocarnos.'],
 [15,'A veces no hace falta más','que acercarnos y mirar a la cámara.'],
 [v(5),'Unos segundos también pueden guardar','la energía de un momento.'],
 [7,'Me gusta conservar estas imágenes','por lo que me hacen sentir al mirarlas.'],
 [sol,'Y pensar en las noches que todavía','podríamos dedicar a estar juntos.'],
 [14,'Una conversación sin mirar el reloj.','Un paseo para despejar la cabeza.'],
 [15,'Quiero seguir encontrando tiempo','para mirarte con este cariño.']]),
 film(6,'Lo bonito de lo sencillo',16,6,'Una película sobre el afecto que cabe en una foto cercana, un rato compartido y una intención sincera.',[
 [16,'A veces lo más bonito','cabe en una fotografía sencilla.'],
 [11,'En acercarnos un poco más','para que salgamos los dos.'],
 [4,'En una sonrisa que aparece','mientras miramos hacia la cámara.'],
 ['cielo','Quiero prestar atención a eso:','a lo que hace agradable compartir el día.'],
 [9,'A los ratos que se vuelven compañía.','Al gusto de tener a alguien cerca.'],
 [1,'También quiero cuidar mi manera','de decirte lo que siento.'],
 [22,'Con palabras claras y gestos pequeños','que no se queden solo en una pantalla.'],
 [16,'Este es uno de esos gestos, Martin.','Lo preparé pensando en ti.']]),
 film(7,'Todavía nos quedan sonrisas',25,7,'Una invitación a seguir creando momentos propios, sin prisa y con ganas de disfrutar el camino.',[
 [25,'Todavía hay fotografías','que no hemos tomado.'],
 [21,'Planes que pueden empezar','con una ocurrencia y una sonrisa.'],
 [20,'Lugares que quizá queramos conocer.','O volver a mirar con otros ojos.'],
 [mar,'Días para bajar el ritmo','y disfrutar de estar cerca.'],
 [24,'Quiero que también haya espacio','para preguntarnos qué se nos antoja hacer.'],
 [8,'Para elegir entre algo nuevo','o un rato de tranquilidad.'],
 [18,'Ojalá el próximo capítulo','nos dé más motivos para sonreír.'],
 [25,'Me ilusiona pensar en lo que viene.','Y poder compartirlo contigo, Martin.']]),
 {num:8,tipo:'serie',titulo:'Nuestro álbum, sin prisa',anio:2026,clasificacion:'TP',imagen:foto(13),sinopsis:'Tres capítulos para mirar lo cercano, los paisajes y la compañía que aparece en este álbum.',creditos:[['Para','Martin'],['De','Mari']],episodios:[
 ep('Cerquita de ti','Los retratos más cercanos y las pequeñas formas de decir que alguien nos importa.',0,[
 [5,'Hay una cercanía que se nota','incluso antes de decir nada.'],[17,'En cómo cabemos en una foto.','En acercarnos para salir juntos.'],[12,'Me gusta mirar esos gestos','y dedicarles un momento.'],[22,'Detener la prisa del día','para poner atención a lo que siento.'],['rosas','Quiero que sepas que este cariño','también busca formas de expresarse.'],[v(2),'Una imagen, unos segundos,','una canción elegida para ti.'],[23,'Son maneras pequeñas','de hacerte llegar algo importante.'],[2,'Martin, me alegra compartir','este rincón contigo.']]),
 ep('El paisaje y la compañía','Fotos al aire libre y deseos de nuevos paseos, sin convertirlos en planes ya acordados.',8,[
 [20,'Algunas fotografías tienen','un horizonte que invita a quedarse.'],[19,'Cielo, agua y espacio','para mirar un poco más lejos.'],[10,'Otras nos llevan hacia las piedras','y las formas del paisaje.'],[8,'Me gusta que en este álbum','también haya aire libre.'],[mar,'El mar de esta escena acompaña','las ganas de respirar con calma.'],[25,'Me gustaría compartir más paseos.','Elegirlos contigo, a nuestro ritmo.'],[21,'Encontrar algo que nos divierta','y tomar una foto para guardarlo.'],[20,'A veces el mejor plan empieza','por tener ganas de estar juntos.']]),
 ep('Una foto más','El valor de mirar el álbum desde otra emoción cada vez.',2,[
 [13,'En un collage caben varias escenas.','En el cariño caben muchas más.'],[3,'Me detengo en una fotografía','y encuentro una razón para seguir mirando.'],[6,'Después viene otra imagen.','Otro gesto y otra forma de recordar.'],[9,'También hay compañía alrededor.','El álbum se hace más amplio.'],[v(1),'Y cuando la imagen se mueve,','el momento encuentra otra manera de volver.'],[11,'Ojalá quieras regresar a estas fotos','cuando te apetezca un rato bonito.'],[4,'No hace falta verlas siempre igual.','También cambia lo que sentimos.'],[13,'Hoy yo las miro con cariño.','Por eso quise reunirlas para ti.']])]},
 {num:9,tipo:'serie',titulo:'Lo que quiero cuidar contigo',anio:2026,clasificacion:'TP',imagen:foto(24),sinopsis:'Gratitud, conversaciones y sueños: tres capítulos sobre lo que Mari desea cuidar en los días que vienen.',creditos:[['Para','Martin'],['De','Mari']],episodios:[
 ep('Tiempo para escucharnos','Una intención para los días cotidianos: preguntar, escuchar y comprender con atención.',3,[
 [24,'Me gustaría que siempre','nos hagamos tiempo para conversar.'],[16,'Preguntarte cómo estás','y escuchar de verdad tu respuesta.'],[1,'Poder decirte también','lo que me preocupa y lo que me alegra.'],['cielo','Sin tener que encontrar','las palabras perfectas a la primera.'],[6,'Con paciencia para entendernos.','Con respeto por lo que siente el otro.'],[v(3),'Que compartir no sea solo','estar cerca en una fotografía.'],[18,'Que se note en la atención','que nos dedicamos cada día.'],[25,'Eso también quiero regalarte:','ganas de escucharte, Martin.']]),
 ep('Tus sueños también importan','Deseos de apoyo y de celebrar los pasos que cada uno elija dar.',9,[
 [19,'Quiero saber qué te ilusiona.','Qué te gustaría intentar o aprender.'],[10,'Qué meta te hace mirar adelante','con ganas de dar el siguiente paso.'],[8,'Y compartir contigo mis propias ideas.','Las que apenas estoy empezando a imaginar.'],['horizonte','Que cada uno tenga espacio','para elegir su camino.'],[sol,'Y encuentre en el otro','ánimo para seguir avanzando.'],[17,'Me gustaría celebrar tus logros','con la misma alegría con que te dedico esto.'],[20,'También acompañar los días','en que lo importante sea descansar.'],[2,'Que nuestros sueños tengan lugar.','Y el cariño, formas de apoyarlos.']]),
 ep('Seguimos escribiendo','El último capítulo deja una invitación a compartir el próximo momento bonito.',4,[
 [7,'Esta serie está llegando al final.','Pero todavía quiero decirte algo.'],[14,'Me gustaría que encontremos','más ocasiones para disfrutar juntos.'],[v(4),'Sin esperar a que todo sea perfecto.','Con ganas de compartir lo que hay.'],[15,'Reírnos cuando aparezca la oportunidad.','Decir lo que sentimos cuando haga falta.'],[22,'Cuidar las cosas pequeñas','que hacen agradable estar cerca.'],[v(5),'Volver a una foto o a un video','y encontrar una emoción que nos una.'],[18,'Martin, gracias por recibir','este regalo que preparé para ti.'],[25,'La próxima página está por escribirse.','Con mucho cariño, Mari.']]) ]}
 ];
 c.extras=[{titulo:'Dos en una fotografía',img:foto(17),texto:'Hay cariño en acercarnos para que salgamos juntos.'},{titulo:'Un álbum compartido',img:foto(13),texto:'Distintas imágenes, un mismo deseo de guardar lo bonito.'},{titulo:'Con el horizonte de fondo',img:foto(20),texto:'Fotografías para disfrutar del paisaje y de la compañía.'},{titulo:'La próxima sonrisa',img:foto(25),texto:'Ojalá sigamos encontrando motivos para compartir tiempo juntos.'}];
 const carta=['Martin:',
 'Quise hacerte un regalo que pudieras abrir con calma. Algo que reuniera nuestras fotografías, los videos y la música que elegí para ti. Me gusta pensar que, entre una escena y otra, vas a encontrar un motivo para sonreír.',
 'Al mirar estas imágenes me dan ganas de detenerme en lo sencillo: salir juntos en una foto, acercarnos un poco más, guardar el paisaje de fondo. Hay retratos, paseos y momentos con compañía. No hace falta ponerlos todos en orden para darles un lugar bonito.',
 'Quiero darte las gracias por lo que tu presencia significa para mí. La canción que lleva tu nombre expresa algo que quería dedicarte: la alegría de compartir la vida contigo y el agradecimiento por tu esfuerzo. Veo la dedicación con la que trabajas y quiero que tú también encuentres cuidado, descanso y motivos para disfrutar. Por eso quise acompañar estas palabras con música e imágenes: para que el cariño llegara de otras maneras.',
 'Me gustaría que sigamos encontrando tiempo para escucharnos. Para preguntarnos cómo estamos y qué necesitamos; para compartir lo que nos alegra y hablar con respeto de lo que nos cuesta. Quiero cuidar esa forma de acompañarnos, con atención y sin dar las cosas por hechas.',
 'También me ilusiona conocer los sueños que hoy te mueven. Saber qué te gustaría aprender, intentar o conseguir. Deseo que encuentres espacio para ellos y que podamos animarnos a dar los pasos que cada uno elija, celebrar los avances y tener paciencia con los días más lentos.',
 'Cuando pienso en lo que viene, no necesito imaginar un plan enorme. Me gustaría compartir más ratos contigo, elegir algún paseo, disfrutar de una conversación y seguir tomando fotografías que nos den ganas de volver a mirar. Que el cariño se sienta en lo cotidiano.',
 'Ojalá este regalo te haga sentir querido. Ojalá alguna canción se quede contigo y alguna imagen te invite a sonreír. Si te dan ganas de contarme qué sentiste, me encantará escucharte.',
 'Martin, esta dedicatoria es para ti. Gracias por darle tu presencia a este álbum y por recibir estas palabras con el cariño con el que las preparé.\n\nCon mucho cariño,\nMari'].join('\n\n');
 c.final={titulo:'Martin, una carta para ti',imagen:foto(22),sinopsis:'Cinco preguntas para escucharte, una carta de Mari y uno de sus videos.',preguntas:['¿Qué sentiste al ver este regalo?','¿Qué fotografía o video te hizo sonreír más?','¿Cuál de las canciones te gustaría volver a escuchar conmigo?','¿Qué sueño o plan te gustaría que compartiéramos?','¿Qué te gustaría decirme después de ver esta dedicatoria?'],carta:()=>carta};
 c.creditos=[['Para','Martin'],['De','Mari'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Recuerdos','Las 25 fotografías y los 5 videos recibidos'],['Ambientes visuales','Paisajes simbólicos de Pexels'],['Lo que viene','Más tiempo para compartir']];
 c.postCreditos={imagen:foto(25),etiqueta:'UNA ÚLTIMA COSA',texto:'Martin, me gustaría seguir compartiendo momentos contigo.',anuncio:'Continuará',subtitulo:'La próxima sonrisa todavía está por llegar.',sorpresa:'¿Elegimos juntos nuestro próximo plan? Con mucho cariño, Mari.'};
 if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
  if(document.body.dataset.page!=='home'||new URLSearchParams(location.search).has('ver'))return;
  const rows=document.querySelector('#rows');if(!rows)return;
  const section=document.createElement('section');section.className='videos-recuerdo';
  section.innerHTML='<h2>Nuestros videos completos</h2><p>Cinco momentos para volver a ver con calma.</p><div class="videos-grid">'+[1,2,3,4,5].map(n=>`<article><video controls playsinline preload="none" poster="assets/fotos/video-${String(n).padStart(2,'0')}.webp" src="assets/video/momento-${String(n).padStart(2,'0')}.mp4" aria-label="Video de nuestro álbum ${n}"></video><h3>Un momento de nuestro álbum · ${n}</h3></article>`).join('')+'</div>';
  rows.append(section);section.addEventListener('play',event=>{section.querySelectorAll('video').forEach(video=>{if(video!==event.target)video.pause();});},true);
 });
})();
