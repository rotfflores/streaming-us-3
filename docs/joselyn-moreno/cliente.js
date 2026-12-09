(() => {
 const c=window.TDN, B='Joselyn Moreno Acosta';
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, amb=n=>`assets/ambiente/${n}.webp`;
 const sol={img:'assets/ambiente/atardecer.mp4',poster:amb('atardecer')},mar={img:'assets/ambiente/olas.mp4',poster:amb('olas')};
 const video=n=>({img:`assets/video/momento-${String(n).padStart(2,'0')}.mp4`,poster:`assets/fotos/video-${String(n).padStart(2,'0')}.webp`});
 const tracks=[['Hallelujah — Rufus Wainwright','hallelujah'],['Loco (Tu Forma De Ser) — Los Auténticos Decadentes','loco'],['La Passion — Gigi D’Agostino','la-passion'],['Purple Rain — Prince','purple-rain'],['Baby Come Back — Player','baby-come-back']].map(([titulo,slug])=>({titulo,src:`assets/audio/${slug}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con cariño',nombreB:'Joselyn',nombreCompletoA:'',nombreCompletoB:B,apodos:['Joselyn','Joselyn'],apodo:'Joselyn',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[0].titulo,artista:'Rufus Wainwright',viajes:[],dificiles:[],anecdota:'Fotografías y canciones para celebrar lo bonito de tenerte cerca.',culpableAnecdota:2,gustosB:[],suenos:['Encontrar tiempo para disfrutar juntos','Cuidar el cariño con pequeños detalles','Seguir creando recuerdos que nos hagan sonreír'],mensajeFinal:'Joselyn, gracias por inspirar este regalo. Ojalá cada canción te recuerde lo valiosa que eres y las ganas de seguir compartiendo cosas bonitas contigo.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(11),perfilPareja:foto(5),t0:foto(5),t1:foto(1),t2:foto(3),t3:foto(7),t4:foto(11),t5:foto(6),t6:foto(9),t7:foto(10),final:foto(6),puzzle:foto(5),puzzle2:foto(11),postCreditos:foto(6)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/para-joselyn.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'joselyn',passwordAliases:[],pistaPassword:'Tu primer nombre, en minúsculas.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'526241842431',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Cada canción lleva a ti',url:'https://streaming-us-3.rotfstudio.com/joselyn-moreno/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Cariño, música y momentos',heroTag:'SOLO PARA JOSELYN',heroTop:'Hay emociones que encuentran su canción',sinopsis:'Joselyn, este espacio guarda algo sencillo y enorme: el cariño de pensar en ti. Cuatro películas y una serie con tus fotografías, tus videos y Hallelujah como el corazón de esta dedicatoria.',generos:['Para Joselyn','Lo que sentimos','Lo que viene'],filaRecomendada:'Canciones para volver a ti'});
 const scenes=rows=>rows.map(([m,...texto])=>typeof m==='number'?{img:foto(m),poster:foto(m),texto}:typeof m==='string'?{img:amb(m),poster:amb(m),texto}:{...m,texto});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:96,musica:track.src,cancion:track.titulo,escenas:scenes(rows),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para',B],['Hecho con','Mucho cariño'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Donde el cariño se vuelve canción',5,tracks[0],'Hallelujah acompaña las imágenes más especiales de este regalo. Una pausa para decirte, Joselyn, cuánto vale tu presencia.',[
 [5,'Joselyn, hay emociones','que encuentran su lugar en una canción.'],
 [6,'Esta es para ti.','Para mirarla y escucharla sin prisa.'],
 [7,'Hay imágenes que brillan por sí solas.','Y otras que brillan más al recordarlas.'],
 [sol,'Quisiera que estas notas te llegaran','como un abrazo tranquilo.'],
 [11,'Que te recordaran lo valiosa que eres.','Lo bonito de tu forma de estar en el mundo.'],
 [video(1),'Aquí también tienen lugar','los instantes que siguen en movimiento.'],
 [3,'A veces basta un paisaje,','algo para compartir y buena compañía.'],
 [4,'A veces basta la cercanía.','Esa que una fotografía consigue guardar.'],
 ['cielo','No hace falta tener todas las palabras.','El cariño también sabe escuchar.'],
 [10,'Que la ternura encuentre espacio','entre las cosas de cada día.'],
 [6,'Joselyn, este regalo tiene tu nombre.','Y está hecho para dejarte una sonrisa.'],
 [5,'Hallelujah es el corazón de esta película.','Tú eres el corazón de esta dedicatoria.']]),
 film(1,'La alegría de tu forma de ser',1,tracks[1],'Una película para celebrar lo espontáneo, las sonrisas y los detalles que hacen especial compartir tiempo contigo.',[
 [1,'Hay compañía que vuelve distinto','hasta el trayecto más sencillo.'],
 [2,'Y una alegría que no necesita','salir perfecta en una fotografía.'],
 [11,'Joselyn, qué bonito poder ser uno mismo.','Reír, acercarse y disfrutar el instante.'],
 [9,'Un detalle puede decir mucho.','También cuando viene con una sonrisa.'],
 [8,'El cariño puede aparecer','en medio de un día cualquiera.'],
 [video(2),'Hay momentos que no quieren quedarse quietos.','Por eso también se guardan en video.'],
 [4,'Me gusta pensar en lo espontáneo.','En la ternura que aparece sin ensayar.'],
 [mar,'Que nunca nos falten razones','para disfrutar las cosas sencillas.'],
 [10,'Que haya espacio para las risas.','Y para cuidar a quienes queremos.'],
 [3,'No todo necesita ser una gran ocasión.','A veces lo especial es compartir.'],
 [1,'Tu forma de ser merece cariño.','Atención y libertad para brillar.'],
 [2,'Esta película celebra esa alegría:','la de tenerte presente, Joselyn.']]),
 film(2,'Las ganas de seguir compartiendo',3,tracks[2],'Un ritmo para mirar hacia adelante: tiempo juntos, nuevos paisajes y ganas de seguir creando momentos bonitos.',[
 [3,'Hay planes que empiezan con algo pequeño:','las ganas de compartir un rato más.'],
 ['horizonte','No sé qué paisajes vendrán.','Me ilusiona imaginar cosas bonitas.'],
 [1,'Un paseo. Una conversación.','Una foto que salga sin planearla.'],
 [2,'Más ocasiones para sonreír','y disfrutar la compañía.'],
 [sol,'Más tiempo para detenernos','cuando el mundo vaya demasiado rápido.'],
 [8,'Más detalles que digan:','pensé en ti.'],
 [9,'Que los días sencillos también tengan','su propia forma de celebrarse.'],
 [11,'Que podamos escucharnos con calma.','Hablar con confianza y respeto.'],
 [mar,'Que cada sueño encuentre espacio.','Y cada esfuerzo, un poco de compañía.'],
 [10,'Que lo que compartamos nos haga bien.','Y nos deje recuerdos cálidos.'],
 [6,'No hace falta escribir todo el futuro.','Basta cuidar lo bonito de hoy.'],
 [3,'Joselyn, que haya más motivos','para seguir creando recuerdos.']]),
 film(3,'Lo que quiero agradecerte',7,tracks[3],'Una dedicatoria serena para agradecer tu presencia y desearte calma, cariño y un camino lleno de posibilidades.',[
 [7,'Hay cosas que merecen una pausa.','Y personas que merecen unas palabras.'],
 [5,'Joselyn, hoy estas palabras son para ti.','Con toda la ternura de este regalo.'],
 [6,'Gracias por inspirar el deseo','de preparar algo especial.'],
 ['rosas','Por recordarnos que el cariño','también se expresa con detalles.'],
 [4,'Que te sientas escuchada.','Que tus emociones tengan un lugar.'],
 [11,'Que encuentres apoyo para tus sueños.','Y confianza para elegir tu camino.'],
 [mar,'Que no te falten ratos de calma.','De esos que ayudan a respirar mejor.'],
 [10,'Que haya ternura a tu alrededor.','Y tiempo para quienes te hacen bien.'],
 [video(1),'Que puedas volver a tus imágenes','y encontrar algo que quieras conservar.'],
 [3,'Que la vida también te sorprenda','con días ligeros y alegres.'],
 [sol,'Ojalá este regalo te acompañe','cuando quieras volver a sentir algo bonito.'],
 [7,'Gracias, Joselyn.','Por darle sentido a esta dedicatoria.']]),
 {num:4,tipo:'serie',titulo:'Pequeños instantes, mucho cariño',anio:2026,clasificacion:'TP',imagen:foto(11),musica:tracks[0].src,cancion:tracks[0].titulo,sinopsis:'Tres episodios para volver a las fotografías, encontrar gratitud en lo sencillo y dedicarle buenos deseos a lo que viene.',creditos:[['Para',B],['Canción principal',tracks[0].titulo]],episodios:[
 ep('Volver a mirar','Las fotografías encuentran otro ritmo con Baby Come Back. Un capítulo sobre el cariño de volver a un instante.',tracks[4],[
 [11,'Volver a una imagen','es regalarle un poco más de tiempo.'],[1,'Mirar lo que pasa en los bordes.','Notar un gesto, una cercanía.'],[2,'Encontrar algo que antes','había pasado desapercibido.'],[3,'Dejar que una canción acompañe','lo que una fotografía nos despierta.'],[video(2),'Los videos guardan el movimiento.','Nosotros ponemos la emoción al mirarlos.'],[4,'Hay cercanía en estas imágenes.','Y cariño en la forma de reunirlas.'],[9,'Cada detalle tiene su lugar.','También los que parecen pequeños.'],['horizonte','No se trata de detener el tiempo.','Se trata de aprender a disfrutarlo.'],[11,'Joselyn, ojalá quieras volver aquí','cada vez que necesites una sonrisa.']]),
 ep('Una canción para ti','Hallelujah regresa al centro de esta dedicatoria, entre fotografías y palabras que abrazan.',tracks[0],[
 [5,'Hay canciones que se vuelven un lugar.','Uno al que podemos regresar.'],[6,'Hallelujah tiene aquí ese espacio.','Es la canción principal de tu regalo.'],[7,'Quise darle luz a estas imágenes.','Y dejar que la música hiciera lo suyo.'],[sol,'Que cada nota te llegue con calma.','Que cada palabra lleve cariño.'],[4,'Que encuentres ternura','en las formas sencillas de estar cerca.'],[10,'Y gratitud por la compañía','que hace más cálidos los días.'],[video(1),'Estas imágenes son tuyas.','Esta dedicatoria también.'],['cielo','Hay cosas que se sienten','antes de poder explicarlas.'],[5,'Joselyn, escucha este capítulo','como quien recibe un abrazo.']]),
 ep('El cariño que sigue','Deseos para el camino: respeto, compañía y más momentos que merezcan guardarse.',tracks[3],[
 [3,'Para lo que viene, deseo cosas sencillas.','Y por eso mismo, valiosas.'],[8,'Tiempo para los detalles.','Atención para reconocerlos.'],[9,'Razones para celebrar','sin esperar una gran ocasión.'],[11,'Confianza para decir lo que sentimos.','Paciencia para escucharnos.'],[mar,'Calma para cuidar lo que importa.','Y respeto para acompañarnos.'],[10,'Que quienes queremos encuentren alegría.','Y que podamos compartirla.'],[1,'Que tus sueños sigan siendo tuyos.','Y encuentres ánimo para perseguirlos.'],[6,'Que este regalo sea una manera','de hacerte llegar cariño.'],[5,'La serie termina aquí, Joselyn.','Los buenos deseos siguen contigo.']]) ]}
 ];
 c.extras=[{titulo:'La canción principal',img:foto(5),texto:'Hallelujah de Rufus Wainwright abre esta dedicatoria y vuelve en la serie: el centro musical de tu regalo.'},{titulo:'Detalles que dicen mucho',img:foto(9),texto:'Lo pequeño también tiene su lugar cuando se elige con cariño.'},{titulo:'Momentos en movimiento',img:'assets/fotos/video-02.webp',texto:'Los dos videos recibidos acompañan las películas y la serie.'},{titulo:'Lo que viene',img:foto(3),texto:'Más tiempo para disfrutar, más calma para escucharnos y más recuerdos que nos hagan bien.'}];
 const carta=['Joselyn:',
 'Hay regalos que se preparan buscando la manera de decir algo sencillo: eres importante, tu presencia se valora y mereces recibir cariño. Este espacio nace de esas ganas. De detener el día un momento y dedicarte fotografías, canciones y palabras que puedas volver a encontrar cuando quieras.',
 'Quise que Hallelujah fuera el corazón de todo. Que abriera la primera película y regresara en la serie, como un hilo suave entre las imágenes. Hay canciones que no necesitan explicarse demasiado: basta escucharlas, respirar y dejar que nos acompañen.',
 'Aquí están las fotos y los videos que recibimos, con su luz, sus detalles y su cercanía. Hay sonrisas, flores, paisajes y pequeñas cosas que invitan a mirar con ternura. Quise darles tiempo en la pantalla, para que cada imagen pudiera sentirse y no solamente pasar.',
 'Gracias por inspirar este regalo. Por despertar las ganas de reunir algo bonito y ponerle tu nombre. A veces agradecer empieza por reconocer a una persona, mirarla con atención y dedicarle un espacio donde pueda sentirse querida.',
 'Deseo que te sientas escuchada y valorada. Que tengas libertad para soñar, confianza para elegir y compañía que te haga bien. Que no te falten los detalles que alegran un día ni los ratos de calma que ayudan a descansar el corazón.',
 'Para el camino que viene, me ilusionan las cosas sencillas: compartir tiempo, conversar sin prisa, encontrar una razón para reír y seguir guardando momentos bonitos. Ojalá siempre haya respeto en la manera de acercarnos y sinceridad en la forma de expresar lo que sentimos.',
 'No hace falta tener escrito cada capítulo para desear que sea bueno. Hoy quiero quedarme con eso: con las ganas de cuidar el cariño en el presente y dejar espacio para todo lo bonito que pueda llegar.',
 'Joselyn Moreno Acosta, ojalá este regalo te deje una sonrisa. Que al volver a la música y a las fotografías encuentres la misma intención con que se reunieron: hacerte llegar cariño, gratitud y buenos deseos.\n\nCon mucho cariño.'].join('\n\n');
 c.final={titulo:'Joselyn, estas palabras son para ti',imagen:foto(6),sinopsis:'Cinco preguntas, una carta y un último recorrido por tus fotografías con Hallelujah.',preguntas:['¿Qué sentiste al escuchar Hallelujah con estas imágenes?','¿Qué fotografía o video de este regalo te hizo sonreír?','¿Qué detalle te hace sentir querida y valorada?','¿Qué te ilusiona para los próximos capítulos de tu vida?','¿Qué te gustaría decir después de ver esta dedicatoria?'],carta:()=>carta};
 c.creditos=[['Para',B],['Hecho con','Fotografías, música y cariño'],['Canción principal',tracks[0].titulo],['Banda sonora',tracks.slice(1).map(t=>t.titulo).join(' · ')],['Paisajes de ambiente','Pexels'],['El deseo','Que nunca te falten motivos para sonreír']];
 c.postCreditos={imagen:foto(6),etiqueta:'UNA CANCIÓN MÁS, UN ABRAZO MÁS',texto:'Joselyn, que lo bonito siempre encuentre la manera de llegar a ti.',anuncio:'Los buenos momentos continúan',subtitulo:'Con calma, con ternura y con cariño.',sorpresa:'Cuando quieras volver a estas imágenes, aquí habrá una canción y unas palabras esperando por ti.'};
})();
