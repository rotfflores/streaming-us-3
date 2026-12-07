(() => {
 const c=window.TDN, B='Rafael Edgar Aguilar Bandala';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const amb=n=>`assets/ambiente/${n}.webp`;
 const sol={img:'assets/ambiente/atardecer.mp4',poster:amb('atardecer')}, mar={img:'assets/ambiente/olas.mp4',poster:amb('olas')};
 const tracks=[['El mejor experimento — Edgar Oceransky y Diego Ojeda','el-mejor-experimento'],['Cuando Tú Me Besas — El Bebeto · Versión Mariachi','cuando-tu-me-besas'],['Juré — Carlos Carreira · Live Session','jure'],['Creo en Ti — Reik','creo-en-ti'],['Qué bonito coincidir — Canción para Rafael','cancion-rafael']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con cariño',nombreB:'Rafael Edgar',nombreCompletoA:'',nombreCompletoB:B,apodos:['Rafael','Edgar'],apodo:'Rafael',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[4].titulo,artista:'',viajes:[],dificiles:[],anecdota:'Una dedicatoria inspirada en la alegría de coincidir.',culpableAnecdota:2,gustosB:[],suenos:['Seguir encontrando motivos para sonreír','Compartir tiempo con calma y cariño','Guardar nuevos momentos que valgan la pena'],mensajeFinal:'Rafael, gracias por lo bonito que despierta tu presencia. Este regalo guarda cariño, gratitud y la ilusión de seguir compartiendo momentos que nos hagan bien.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(3),perfilPareja:foto(1),t0:foto(1),t1:foto(10),t2:foto(13),t3:foto(23),t4:foto(25),t5:foto(27),t6:foto(29),t7:foto(30),final:foto(25),puzzle:foto(1),puzzle2:foto(10),postCreditos:foto(30)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-rafael.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'refael',passwordAliases:['rafael'],pistaPassword:'Usa la palabra que recibiste con este regalo; también se acepta tu primer nombre.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'522224685729',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Qué bonito coincidir',url:'https://streaming-us-3.rotfstudio.com/rafael-edgar/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, música y recuerdos',heroTag:'SOLO PARA RAFAEL EDGAR',heroTop:'Hay personas que hacen especial una coincidencia',sinopsis:'Rafael, estas fotografías y canciones tienen algo en común: las ganas de guardar lo bonito. Cuatro películas y una serie para sonreír, agradecer tu presencia y mirar con ilusión lo que viene.',generos:['Una bonita coincidencia','Gratitud','Lo que viene'],filaRecomendada:'Lo bonito de encontrarte'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows,duracion=96)=>({titulo,descripcion,duracion,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Una dedicatoria','Con cariño'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Lo bonito de encontrarte',1,tracks[0],'La emoción de coincidir con alguien que logra quedarse en tus pensamientos. Una dedicatoria para Rafael, entre fotografías y música.',[
 [1,'Rafael, hay personas que llegan','y hacen que prestemos más atención a la vida.'],
 [5,'A una sonrisa. A una mirada.','A las ganas de seguir conversando.'],
 [sol,'Me gusta pensar en lo inesperado:','en todo lo bonito que no hace falta planear.'],
 [9,'Estas imágenes tienen tu presencia.','Y eso basta para querer volver a ellas.'],
 [10,'No necesito ponerle una fecha a este cariño.','Prefiero darle un lugar en estas palabras.'],
 [11,'Hay una emoción especial en coincidir.','En sentir que alguien despierta algo en ti.'],
 ['cielo','Entre tantos caminos posibles,','qué alegría que el tuyo esté en estas fotos.'],
 [12,'Me gusta la naturalidad de una sonrisa','cuando no necesita explicación.'],
 [18,'Las cosas sencillas también merecen','su propia película.'],
 [8,'Un instante puede durar muy poco.','El cariño con que se guarda puede durar mucho más.'],
 [26,'Hasta la imaginación encuentra formas','de guardar lo que nos hace sonreír.'],
 [1,'Este primer capítulo tiene tu nombre.','Rafael: qué bonito coincidir.']]),
 film(1,'La alegría de estar cerca',10,tracks[1],'Sonrisas, detalles y fotografías que invitan a detenerse en lo que hace bien. El cariño también vive en las cosas pequeñas.',[
 [4,'Hay detalles que alegran un día','sin hacer ruido.'],
 [7,'Una sonrisa puede ser suficiente','para cambiar el ánimo.'],
 [2,'Una flor también puede decir:','me acordé de ti.'],
 [6,'Los detalles no necesitan ser perfectos.','Necesitan llevar cariño.'],
 [15,'Quiero guardar lo que hace bien.','Lo que invita a acercarnos con ternura.'],
 [16,'Hay gestos que hablan de compañía.','Y fotografías que invitan a cuidarla.'],
 [17,'Ojalá nunca falten las ganas','de sorprendernos con algo bonito.'],
 ['rosas','Que el cariño encuentre palabras.','Y también tiempo, atención y respeto.'],
 [19,'Me gusta ver una sonrisa tranquila.','De esas que se sienten sinceras.'],
 [20,'Gracias por darles tu presencia','a estas imágenes.'],
 [29,'Que mirar estas fotos te recuerde','que mereces momentos de alegría.'],
 [10,'Rafael, este regalo es una manera','de hacerte llegar un poco de ese cariño.']]),
 film(2,'Gracias por lo que despiertas',13,tracks[2],'Una pausa para agradecer la compañía y expresar lo que a veces cuesta decir. Fotografías para mirar con cariño, sin prisa.',[
 [3,'Rafael, hoy quiero hacer una pausa','y dedicarte algo bonito.'],
 [13,'Agradecer también es detenerse','y reconocer a quien tenemos enfrente.'],
 [14,'Mirar con cariño una fotografía.','Recordar que cada persona es mucho más que una imagen.'],
 [21,'En estas fotos hay compañía.','Hay instantes que merecen su lugar.'],
 [22,'No hace falta explicarlo todo','para guardar algo con ternura.'],
 [23,'Gracias por lo que tu presencia inspira.','Por las ganas de escribir estas palabras.'],
 [24,'Deseo que encuentres calma','y tiempo para lo que te hace bien.'],
 [mar,'Que puedas respirar sin prisa.','Que la vida también te regale descanso.'],
 [25,'Deseo que te sientas valorado.','Que el afecto se note en los detalles.'],
 [27,'Quiero cuidar la manera de acompañarte:','con atención, sinceridad y respeto.'],
 [28,'Hay cariño incluso en imaginar','una versión dibujada de lo que nos importa.'],
 [13,'Gracias, Rafael Edgar.','Por inspirar esta dedicatoria.']]),
 film(3,'Lo que me ilusiona',25,tracks[3],'Deseos para el camino que viene: más calma, más sonrisas y más momentos compartidos. Una invitación a cuidar lo bonito.',[
 [sol,'No conozco todos los capítulos que vienen.','Pero sí lo que deseo para ellos.'],
 [23,'Más momentos en los que se pueda','disfrutar sin mirar el reloj.'],
 [24,'Más calma para escuchar.','Más libertad para decir lo que sentimos.'],
 [25,'Más ocasiones para sentarnos cerca','y compartir una conversación.'],
 [27,'Más fotografías que nazcan','de un momento feliz.'],
 ['horizonte','Que cada quien conserve sus sueños.','Y encuentre apoyo para seguir su camino.'],
 [26,'Que haya espacio para imaginar','cosas que todavía nos ilusionen.'],
 [28,'Que el humor y la ternura','sigan encontrando un lugar.'],
 [30,'Que el cariño se cuide con hechos.','Con paciencia y ganas de entendernos.'],
 [mar,'Mi deseo es sencillo:','que lo que compartamos nos haga bien.'],
 [29,'Rafael, ojalá este regalo te deje','una sonrisa que quieras repetir.'],
 [1,'Hay mucho camino por descubrir.','Hoy celebro lo bonito de coincidir contigo.']]),
 {num:4,tipo:'serie',titulo:'Un instante, muchas emociones',anio:2026,clasificacion:'TP',imagen:foto(30),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres capítulos para mirar las fotografías desde la emoción, agradecer lo que sentimos y dejar abierta la puerta a nuevos momentos.',creditos:[['Para',B],['Con cariño','Una dedicatoria para ti']],episodios:[
 ep('La magia de una coincidencia','La canción para Rafael acompaña esta mirada a la emoción de encontrarse.',tracks[4],[
 [1,'A veces una canción encuentra','las palabras que estábamos buscando.'],[5,'Esta lleva tu nombre, Rafael.','Y la emoción de una coincidencia.'],['cielo','Habla de una conexión inesperada.','De algo que invita a sonreír.'],[9,'Las fotografías le ponen rostros','a lo que sentimos al escucharla.'],[10,'No hace falta resolver el futuro','para disfrutar lo bonito del presente.'],[11,'Hay miradas que invitan','a quedarnos un momento más.'],[12,'Y recuerdos que se guardan mejor','cuando vuelven acompañados de música.'],[18,'Que este capítulo tenga algo de eso:','cercanía, emoción y una sonrisa.'],[26,'Rafael, este instante es para ti.','Disfrútalo sin prisa.']]),
 ep('Los detalles que abrazan','Fotografías, flores y gestos sencillos para expresar gratitud y cercanía.',tracks[1],[
 [2,'El cariño puede tomar muchas formas.','A veces, la de un detalle.'],[6,'A veces, la de una fotografía','que quieres volver a mirar.'],[7,'A veces, una sonrisa inesperada.','O una conversación que hace bien.'],[15,'Lo pequeño también importa.','También merece que lo cuidemos.'],[16,'Ojalá siempre haya respeto','en la forma de estar cerca.'],[17,'Y atención para reconocer','lo que alegra al otro.'],[19,'Gracias por inspirar estas palabras.','Por darle tu nombre a este regalo.'],[20,'Que estas imágenes te acompañen','con la misma calidez con que se eligieron.'],[29,'Rafael: aquí hay cariño para ti.','También en los detalles más sencillos.']]),
 ep('Más motivos para sonreír','Deseos para el camino: calma, compañía y nuevas alegrías que lleguen a su tiempo.',tracks[3],[
 [13,'Quiero cerrar con un deseo:','que la vida te trate con cariño.'],[14,'Que encuentres motivos para celebrar','y personas con quienes compartirlos.'],[21,'Que sepas reconocer lo valioso','en tu camino y en quienes te acompañan.'],[22,'Que guardes los recuerdos que te hacen bien.','Y te permitas crear otros nuevos.'],[23,'Que haya tiempo para respirar.','Para disfrutar el paisaje y la compañía.'],[24,'Que tus sueños encuentren espacio.','Y tu corazón encuentre calma.'],[25,'Que lo bonito no tenga que apresurarse.','Que llegue y se cuide a su tiempo.'],[27,'Que siempre puedas volver a una imagen','y encontrar una razón para sonreír.'],[30,'Aquí termina la serie.','El cariño sigue más allá de la pantalla.']]) ]}
 ];
 c.extras=[{titulo:'Sonrisas que se quedan',img:foto(10),texto:'Una fotografía puede guardar algo sencillo y enorme a la vez: la emoción de compartir un instante.'},{titulo:'Detalles con cariño',img:foto(2),texto:'Flores, imágenes y pequeñas formas de decir: pensé en ti.'},{titulo:'También en la imaginación',img:foto(26),texto:'Los dibujos recibidos tienen su propio lugar entre las fotografías de esta dedicatoria.'},{titulo:'Mirar hacia adelante',img:foto(25),texto:'El futuro no necesita una promesa enorme para ilusionar. También puede empezar por querer compartir más momentos que nos hagan bien.'}];
 const carta=['Rafael Edgar:',
 'Hay encuentros que dejan una sensación bonita, aunque cueste encontrar las palabras para explicarla. Este regalo nace de esas ganas de detenerse un momento, mirar las fotografías y dejar que la música diga también lo suyo.',
 'Me gusta la idea de coincidir: entre tantos caminos y tantas personas, encontrar a alguien que despierte curiosidad, ternura y ganas de seguir compartiendo. Tu presencia le da sentido a estas imágenes y a las canciones elegidas para acompañarlas.',
 'Aquí hay sonrisas, detalles, flores y formas distintas de guardar lo que importa. También hay dibujos que convierten el cariño en imaginación. Quise que todo tuviera un lugar, porque lo bonito no siempre se cuenta en orden ni necesita una fecha para sentirse especial.',
 'Gracias por lo que inspiras. Por las ganas de preparar estas palabras y elegir una canción que lleva tu nombre. A veces agradecer consiste en algo así de sencillo: mirar a una persona con cariño y decirle que su presencia merece una dedicatoria.',
 'Deseo que te sientas valorado y escuchado. Que tengas espacio para tus sueños, calma para tus días y motivos para sonreír. Que encuentres compañía que te haga bien y momentos en los que puedas ser tú, con tranquilidad.',
 'Para lo que viene, me ilusionan las cosas sencillas: compartir más tiempo, escucharnos con atención y seguir encontrando detalles que alegren el día. No sé cómo será cada capítulo; sí deseo que lo que compartamos nazca del respeto, la sinceridad y el cariño.',
 'Ojalá al volver a estas fotos encuentres una emoción que quieras guardar. Ojalá esta música te acompañe y te recuerde que hay afecto detrás de cada parte de este regalo.',
 'Rafael, gracias por lo bonito de coincidir. Esta película termina, pero las ganas de desearte cosas buenas se quedan.\n\nCon mucho cariño.'].join('\n\n');
 c.final={titulo:'Rafael, unas palabras para ti',imagen:foto(25),sinopsis:'Cinco preguntas, una carta y un montaje con las 30 fotografías y tu canción completa.',preguntas:['¿Qué sentiste al ver estas fotografías y escuchar las canciones?','¿Qué imagen de este regalo guardarías con más cariño?','¿Qué detalle te hace sentir acompañado y valorado?','¿Qué te ilusiona para los próximos capítulos de tu vida?','¿Qué te gustaría decir después de ver esta dedicatoria?'],carta:()=>carta};
 c.creditos=[['Para',B],['Hecho de','Fotografías, música y cariño'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['Ambientes visuales','Paisajes de Pexels'],['El deseo','Más motivos para sonreír'],['Con cariño','Esta dedicatoria es para ti']];
 c.postCreditos={imagen:foto(30),etiqueta:'TODAVÍA QUEDA LO BONITO',texto:'Rafael, que nunca te falten motivos para sonreír.',anuncio:'Los buenos momentos continúan',subtitulo:'Con calma, con cariño y a su tiempo.',sorpresa:'Gracias por darle tu presencia a estas imágenes. Que esta canción te recuerde todo lo bonito que inspira coincidir contigo.'};
})();
