(() => {
 const c=window.TDN,foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`,amb=n=>`assets/ambiente/${n}.webp`;
 const sol={img:'assets/ambiente/atardecer.mp4',poster:amb('atardecer')},mar={img:'assets/ambiente/olas.mp4',poster:amb('olas')},v=n=>({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/video/momento-${String(n).padStart(2,'0')}.webp`});
 const tracks=[['Perfecta — Banda Los Recoditos','perfecta'],['Mi Mayor Anhelo — Banda MS','mi-mayor-anhelo'],['The Scientist — Coldplay','the-scientist'],['Yellow — Coldplay','yellow'],['Polvo Rosita — Lenin Ramírez','polvo-rosita']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Arturo',nombreB:'Claudia',nombreCompletoA:'Arturo',nombreCompletoB:'Claudia',apodos:['Claudia','Mi amor'],apodo:'Claudia',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Banda Los Recoditos',viajes:[],dificiles:[],anecdota:'',culpableAnecdota:2,gustosB:[],suenos:['Compartir más tiempo de calidad','Seguir creando recuerdos juntos','Acompañarnos con cariño y respeto'],mensajeFinal:'Claudia, este regalo lleva mis ganas de decirte cuánto te quiero. Gracias por lo bonito que compartimos. Me ilusiona seguir construyendo momentos contigo. Con amor, Arturo.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(10),perfilPareja:foto(1),t0:foto(1),t1:foto(12),t2:foto(17),t3:foto(14),t4:foto(20),t5:foto(2),t6:foto(11),t7:foto(18),final:foto(21),puzzle:foto(1),puzzle2:foto(12),postCreditos:foto(17)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-claudia-v2.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'claudia',passwordAliases:[],pistaPassword:'Tu nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'528127498405',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Contigo, Claudia',url:'https://streaming-us-3.rotfstudio.com/arturo-claudia/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Recuerdos, música y amor',heroTag:'DE ARTURO PARA CLAUDIA',heroTop:'Lo bonito de esta historia es compartirla contigo.',sinopsis:'Claudia, nuestras fotos y canciones tienen algo en común: me dan ganas de volver a ti. Cuatro películas y una serie para mirarte con cariño, agradecer lo compartido y soñar con los capítulos que vienen.',generos:['Nuestra complicidad','Gracias por tanto','Lo que viene'],filaRecomendada:'Historias que llevan tu nombre'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:96,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Claudia'],['Con amor','Arturo'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 const mensaje=(id,titulo)=>({img:`assets/mensajes/${id}.svg`,poster:`assets/mensajes/${id}.svg`});
 c.temporadas=[
 film(0,'Qué bonito coincidir contigo',21,tracks[0],'La alegría de mirarnos juntos y dedicarte unas palabras que se queden cerca.',[
 [21,'Claudia, quise empezar por nosotros.','Por lo bonito que siento al vernos juntos.'],
 [mensaje('01'),'Hay personas que hacen especial un instante.','Tú eres una de ellas para mí.'],
 [2,'Una fotografía guarda un momento.','A mí también me devuelve una emoción.'],
 [6,'La alegría de estar cerca de ti.','De compartir un pedacito del día.'],
 [v(1),'Quise guardar también el movimiento.','La vida que hay entre una foto y otra.'],
 [10,'Tu sonrisa tiene un lugar especial','en mi manera de recordar.'],
 ['cielo','No necesito esperar una fecha especial','para dedicarte algo bonito.'],
 [mensaje('02'),'Esta historia empieza con algo sencillo:','me hace feliz regalarte estas palabras.']]),
 film(1,'Nuestros pequeños grandes momentos',22,tracks[3],'La playa, los paisajes y esa compañía que hace que un momento merezca recordarse.',[
 [22,'Hay paisajes que se quedan en una foto.','Y compañía que se queda en el corazón.'],
 [3,'El agua, la luz, el aire.','Hay instantes que invitan a respirar más despacio.'],
 [v(5),'Qué bonito guardar algo más que el paisaje.','También la alegría de estar ahí.'],
 [12,'Me ilusiona seguir descubriendo lugares contigo.','Y disfrutar también el camino.'],
 [mar,'Que siempre encontremos un momento','para bajar el ritmo y estar presentes.'],
 [v(6),'La vida también está en lo espontáneo.','En esos instantes que no necesitan un guion.'],
 [19,'Me gusta verte disfrutar el mundo','con tu propia manera de vivirlo.'],
 [mensaje('03'),'Que todavía nos esperen muchos momentos','que queramos volver a contar.']]),
 film(2,'Gracias por lo que compartimos',15,tracks[2],'Palabras para agradecer, disfrutar los detalles y cuidar el cariño con atención.',[
 [4,'Claudia, hoy quiero darte las gracias.','Con tiempo. Con calma. Con cariño.'],
 [9,'Los detalles pueden decir mucho.','Hoy quiero que también lo digan las palabras.'],
 [mensaje('04'),'Quiero que te sientas querida.','Escuchada y valorada.'],
 [15,'Ojalá esta dedicatoria te haga sonreír','con la calidez con que fue pensada.'],
 [v(4),'Hay sonrisas que llenan una imagen.','Y ganas de que esas sonrisas duren.'],
 [18,'Deseo que sigamos cuidando nuestros vínculos.','Y celebrando la compañía que nos hace bien.'],
 ['rosas','Que el cariño encuentre tiempo y atención.','Que también se note en los días sencillos.'],
 [mensaje('05'),'Gracias, Claudia.','Estas palabras van de mi corazón al tuyo.']]),
 film(3,'Lo que sueño contigo',23,tracks[1],'Deseos para el futuro: nuevos recuerdos, tiempo de calidad y espacio para crecer.',[
 [23,'Me ilusiona pensar en lo que viene.','En todo lo que todavía podríamos compartir.'],
 [13,'Deseo verte disfrutar tus logros.','Encontrar alegría en tus propios pasos.'],
 [mensaje('06'),'Que tus metas tengan espacio.','Que puedas seguir creciendo a tu manera.'],
 [14,'Sueño con seguir encontrando','motivos para hacerte sonreír.'],
 ['horizonte','Con conocer más paisajes.','Y disfrutar también el camino.'],
 [11,'Con encontrar tiempo para nosotros.','Sin esperar a que todo sea perfecto.'],
 [sol,'No conozco cada vuelta del camino.','Sí sé que me ilusiona cuidarlo contigo.'],
 [mensaje('07'),'Mi deseo es sencillo:','que lo que venga nos encuentre queriéndonos bien.']]),
 {num:4,tipo:'serie',titulo:'Contigo, un capítulo más',anio:2026,clasificacion:'TP',imagen:foto(20),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos para celebrar nuestra complicidad, disfrutar lo cotidiano y cuidar lo que viene.',creditos:[['Para','Claudia'],['Con amor','Arturo']],episodios:[
 ep('La alegría de encontrarnos','Sonrisas, música y momentos compartidos que tienen su propio ritmo.',tracks[4],[
 [8,'Hay momentos que parecen tener','su propia música de fondo.'],
 [mensaje('08'),'Este capítulo tiene ganas de sonreír.','De celebrar lo bonito de estar cerca.'],
 [20,'Qué bonito compartir la alegría.','Disfrutar sin tener que explicarlo todo.'],
 [mensaje('09'),'Que nunca falten motivos para celebrar.','Ni ganas de disfrutar la compañía.'],
 [16,'Hoy estas imágenes tienen su propio lugar.','Para mirarlas sin prisa y recordar lo compartido.'],
 [mensaje('10'),'Me gusta pensar en el siguiente encuentro.','Y en lo bonito que todavía puede regalarnos.']]),
 ep('Lo valioso de cada día','Una pausa para la compañía, los detalles y las cosas que hacen bien.',tracks[0],[
 [17,'Lo bonito de quererte','también está en lo cotidiano.'],
 [v(2),'En sentarnos a la mesa.','En hacer de una pausa un buen momento.'],
 [mensaje('11'),'No todo necesita un gran escenario.','A veces basta compartir el tiempo.'],
 [v(3),'Lo sencillo tiene su propia magia.','Ojalá nunca perdamos las ganas de disfrutarlo.'],
 [7,'Quiero aprender a acompañarte mejor.','Escuchar lo que sientes y lo que te ilusiona.'],
 [mensaje('12'),'Que el cariño encuentre formas de estar presente.','En las palabras y en los pequeños gestos.']]),
 ep('Seguir eligiendo lo bonito','Un último capítulo para expresar lo que deseo cuidar y seguir construyendo contigo.',tracks[3],[
 [1,'Claudia, me importa lo que compartimos.','Y me ilusiona seguir cuidándolo.'],
 [mensaje('13'),'Quiero sumar tiempo de calidad.','Y hacer espacio para escucharnos con calma.'],
 [5,'Seguir disfrutando los momentos sencillos.','Encontrar nuevas razones para estar cerca.'],
 [mensaje('14'),'Que cada uno pueda ser quien es.','Con confianza, respeto y cariño.'],
 [mensaje('15'),'Que haya más recuerdos por crear.','Y ganas de vivirlos antes de guardarlos.'],
 [mensaje('16'),'La pantalla termina.','Mis ganas de compartir contigo continúan.']]) ]}
 ];
 c.extras=[{titulo:'Nuestra complicidad',img:foto(1),texto:'Me gusta volver a las imágenes que nos reúnen.'},{titulo:'Pequeños grandes detalles',img:foto(9),texto:'El cariño también encuentra su voz en los gestos sencillos.'},{titulo:'El mundo por descubrir',img:foto(12),texto:'Me ilusiona seguir creando recuerdos contigo.'},{titulo:'Tu sonrisa, protagonista',img:foto(14),texto:'Hoy estas canciones y palabras llevan tu nombre.'}];
 const carta=['Claudia:',
 'Quise hacerte un regalo al que pudieras volver cuando quisieras encontrar unas palabras de cariño. Por eso reuní nuestras fotografías, los videos y estas canciones: para decirte, a mi manera, que eres muy especial para mí.',
 'Al mirarnos juntos, pienso en lo bonito que es compartir. Una salida, una mesa, un paisaje o un momento sencillo pueden guardar mucho más de lo que parece. Las imágenes no lo cuentan todo, pero sí me recuerdan las ganas que tengo de seguir sumando momentos contigo.',
 'Me gusta tu sonrisa y me gusta verte disfrutar. En estas fotografías hay distintas maneras de ser tú, y en todas encuentro una razón para dedicarte algo bonito. No hace falta esperar una fecha especial para recordarte cuánto te quiero.',
 'Gracias por lo que compartimos. Por la cercanía que guardan nuestras imágenes y por inspirar esta dedicatoria. Ojalá al verla sientas el cariño con que pensé cada parte; ojalá estas palabras te hagan sonreír y te acompañen un ratito.',
 'Para lo que viene, deseo que tengamos más tiempo de calidad. Que podamos escucharnos con calma, disfrutar los días sencillos y seguir descubriendo cosas juntos. Me ilusiona pensar en los recuerdos que todavía podríamos crear.',
 'También deseo que tus sueños tengan espacio. Que encuentres motivos para crecer, para celebrar y para sentirte orgullosa de ti. Quiero aprender a acompañarte con respeto y atención, y que el cariño se note en los pequeños gestos de cada día.',
 'No conozco cada vuelta del camino, pero sí sé que hoy quería detenerme a decirte esto: me importa lo que compartimos y me ilusiona cuidarlo. Que nunca nos falten palabras para agradecer ni ganas de estar presentes.',
 'Claudia, estas películas terminan, pero puedes volver a ellas cuando quieras. Aquí queda una parte de lo que siento por ti, hecha de música, imágenes y mucho cariño.\n\nCon amor,\nArturo.'].join('\n\n');
 c.final={titulo:'Claudia, de mi corazón al tuyo',imagen:foto(21),sinopsis:'Cinco preguntas, una carta de Arturo y un cierre con nuestros videos y música.',preguntas:['¿Qué sentiste al ver este regalo?','¿Cuál de nuestras fotos o videos te hizo sonreír más?','¿Qué momento juntos te gustaría volver a vivir?','¿Qué sueño o plan te ilusiona compartir conmigo?','¿Qué te gustaría decirme después de ver nuestra historia?'],carta:()=>carta};
 c.creditos=[['Para','Claudia'],['Con amor','Arturo'],['Hecho de','Nuestras fotografías, videos y mucho cariño'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Ambientes visuales','Paisajes de Pexels'],['Mi deseo','Seguir creando momentos contigo']];
 c.postCreditos={imagen:foto(17),etiqueta:'NUESTROS CAPÍTULOS CONTINÚAN',texto:'Claudia, lo bonito de esta historia es compartirla contigo.',anuncio:'Todavía queda mucho por vivir',subtitulo:'Más tiempo juntos. Más sonrisas. Más recuerdos.',sorpresa:'Guarda esta historia para volver cuando quieras. Aquí siempre encontrarás unas palabras de amor de Arturo para ti.'};
})();
