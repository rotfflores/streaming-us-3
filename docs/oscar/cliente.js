(() => {
 const c=window.TDN, foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`;
 const tracks=[['Suspiros — El Coyote y su Banda Tierra Santa','suspiros'],['Desde Que Te Conocí — Banda Todo Terreno','desde-que-te-conoci'],['Todo Porque Te Amo — Fidel Rueda','todo-porque-te-amo'],['A Conquistar El Mundo — Banda Todo Terreno','a-conquistar-el-mundo'],['Te Volvería A Elegir — Calibre 50','te-volveria-a-elegir']].map(([titulo,id])=>({titulo,src:`assets/audio/${id}-climax.mp3`}));
 Object.assign(c.pareja,{nombreA:'Con amor',nombreB:'Oscar',nombreCompletoA:'',nombreCompletoB:'Oscar',apodos:['Mi amor','Oscar'],apodo:'Oscar',fechaInicio:'',anioInicio:'',anios:0,aniosManual:0,fechaCodigo:'',ciudad:'',primeraCita:'',cancion:tracks[4].titulo,artista:'Calibre 50',viajes:[],dificiles:[],anecdota:'Fotografías y canciones para dedicarte lo que siento.',culpableAnecdota:2,gustosB:[],suenos:['Cuidar lo que compartimos','Hacer espacio para nuevos recuerdos','Acompañarnos en los sueños de cada uno'],mensajeFinal:'Oscar, te dedico estas imágenes y canciones con amor. Gracias por inspirar tantas palabras bonitas. Mi deseo es seguir eligiendo el cariño, la compañía y las ganas de construir momentos que nos hagan bien.'});
 Object.assign(c.fotos,{hero:'assets/fotos/hero.webp',perfilB:foto(6),perfilPareja:foto(19),t0:foto(19),t1:foto(2),t2:foto(18),t3:foto(16),t4:foto(22),t5:foto(10),t6:foto(15),t7:foto(1),final:foto(18),puzzle:foto(19),puzzle2:foto(2),postCreditos:foto(22)});
 Object.assign(c.media,{intro:'assets/audio/intro.mp3',temporadas:tracks.map(t=>t.src),canciones:tracks.map(t=>t.titulo),musica:'',videoFinal:'assets/video/nuestro-momento.mp4',audioRemitente:''});
 Object.assign(c.acceso,{demo:false,password:'oscar',passwordAliases:[],pistaPassword:'Tu primer nombre.',estreno:''});
 Object.assign(c.notificacion,{whatsapp:'525575477504',email:'',endpoint:''});
 Object.assign(c.sitio,{titulo:'Te volvería a elegir',url:'https://streaming-us-3.rotfstudio.com/oscar/splash.html',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, recuerdos y nuevos sueños',heroTag:'UN REGALO SOLO PARA OSCAR',heroTop:'Nuestro amor en pantalla',sinopsis:'Oscar, hay fotos que abrazan y canciones que dicen lo que sentimos. Cuatro películas y una serie para dedicarte amor, agradecer tu compañía y soñar con más momentos juntos.',generos:['Amor','Gratitud','Sueños compartidos'],filaRecomendada:'Lo que siento por ti'});
 const ep=(titulo,descripcion,track,rows)=>({titulo,descripcion,duracion:96,musica:track.src,cancion:track.titulo,escenas:rows.map(([n,...texto])=>({img:foto(n),poster:foto(n),texto})),interaccion:null,recompensa:''});
 const film=(num,titulo,n,track,sinopsis,rows)=>({num,tipo:'pelicula',titulo,anio:2026,clasificacion:'TP',imagen:foto(n),musica:track.src,cancion:track.titulo,top10:num===0,sinopsis,creditos:[['Para','Oscar'],['Una dedicatoria','Con todo mi amor'],['Banda sonora',track.titulo]],episodios:[ep(titulo,sinopsis,track,rows)]});
 c.temporadas=[
 film(0,'Suspiros que llevan tu nombre',19,tracks[0],'Hay emociones que caben en una mirada y otras que necesitan una canción. Esta película es una forma de acercarme a ti, Oscar.',[
 [1,'Oscar, esta película empieza contigo.','Con lo que siento al mirar nuestras fotos.'],
 [4,'A veces me faltan las palabras.','Entonces aparece una canción y las encuentra.'],
 [5,'Hay miradas que quiero guardar.','Hay sonrisas a las que me gusta volver.'],
 [7,'Me gusta detenerme en estas imágenes.','Mirarlas como quien abre un pequeño tesoro.'],
 [10,'No por la perfección de una fotografía.','Por el cariño que despierta al verla.'],
 [8,'Hasta en blanco y negro,','la emoción conserva todos sus colores.'],
 [14,'Quiero que estas palabras te lleguen','con la calidez de un abrazo.'],
 [19,'Que sepas que hay amor','en cada imagen elegida para ti.'],
 [21,'Un beso puede durar un instante.','La ternura invita a mirarlo otra vez.'],
 [18,'Estas manos también tienen algo que decir:','el cariño merece cuidarse.'],
 [20,'Hoy dejo que la música acompañe','lo que a veces cuesta expresar.'],
 [22,'Oscar, si esta película te regala un suspiro,','quiero que venga acompañado de una sonrisa.']]),
 film(1,'Lo bonito de tenerte cerca',2,tracks[1],'Una dedicatoria a la compañía, las sonrisas y los detalles que hacen valioso compartir un momento.',[
 [2,'Hay algo bonito en estar cerca.','En encontrar un lugar junto a ti.'],
 [3,'En la ternura de un gesto sencillo.','En una fotografía que invita a sonreír.'],
 [6,'Oscar, me gusta la idea','de dedicarte tiempo y atención.'],
 [11,'Que la compañía se sienta en lo cotidiano.','También cuando no hay nada extraordinario.'],
 [12,'Quiero mirar con cariño los detalles.','Lo que hace especial una imagen compartida.'],
 [13,'Una mesa, una sonrisa, un momento.','Hay muchas formas de celebrar la cercanía.'],
 [15,'No hace falta una escena perfecta','para tener ganas de guardarla.'],
 [17,'Lo valioso también vive','en lo sencillo de estar presentes.'],
 [9,'Y en reconocer el cariño','que puede rodear una fotografía.'],
 [16,'Deseo que nunca falten las ganas','de escucharnos y hacernos bien.'],
 [1,'Que acercarnos también signifique','darnos calma, respeto y confianza.'],
 [2,'Oscar, este capítulo celebra','lo bonito que me inspira tenerte cerca.']]),
 film(2,'Todo lo que quiero agradecerte',18,tracks[2],'Palabras para expresar gratitud y amor. Un espacio para decirte cuánto deseo que te sientas querido y valorado.',[
 [18,'Hoy quiero empezar con una palabra:','gracias.'],
 [4,'Gracias por inspirar esta dedicatoria.','Por darle tu nombre y tu presencia.'],
 [6,'Agradecer también es detenerme','y mirar con cariño lo que compartimos.'],
 [8,'Darle espacio a lo que siento.','Decirlo sin esperar una ocasión perfecta.'],
 [10,'Oscar, deseo que te sientas querido.','Que el amor se note en la forma de tratarte.'],
 [11,'Que haya atención para escucharte.','Y respeto para entender tus emociones.'],
 [13,'Que podamos celebrar las alegrías','sin olvidar los pequeños detalles.'],
 [15,'Quiero que el cariño tenga tiempo.','Que no se quede solo en palabras.'],
 [17,'Que encuentre maneras sencillas','de acompañar los días.'],
 [19,'Un abrazo. Un beso. Una mirada.','A veces ahí cabe muchísimo amor.'],
 [20,'Gracias por lo que estas imágenes despiertan.','Por las ganas de volver a mirarlas.'],
 [22,'Oscar, recibe estas palabras','con todo el amor con que fueron pensadas.']]),
 film(3,'Un mundo por descubrir',16,tracks[3],'Deseos para el futuro: cuidar el amor, apoyar los sueños y seguir encontrando motivos para compartir la vida con ilusión.',[
 [16,'Me ilusiona pensar en lo que viene.','En todo lo que aún podemos descubrir.'],
 [1,'No necesito conocer cada paso','para desear cosas bonitas para ti.'],
 [5,'Deseo que tus sueños encuentren espacio.','Y que tengas fuerzas para perseguirlos.'],
 [7,'Que el cariño también sea apoyo.','Una manera de decir: creo en ti.'],
 [9,'Que haya motivos para celebrar.','Y personas con quienes compartir la alegría.'],
 [12,'Que podamos hacer tiempo','para lo que nos acerca y nos hace bien.'],
 [14,'Aprender a escucharnos mejor.','Decir con sinceridad lo que sentimos.'],
 [15,'Disfrutar una conversación.','Descubrir un lugar cuando se pueda.'],
 [17,'Guardar nuevas fotografías','sin olvidarnos de vivir el momento.'],
 [18,'Cuidar el amor con paciencia.','Y las ganas de caminar acompañados.'],
 [21,'Oscar, mi deseo es que lo que venga','nos encuentre con ilusión y ternura.'],
 [19,'Hay un mundo por descubrir.','Qué bonito imaginar más capítulos contigo.']]),
 {num:4,tipo:'serie',titulo:'Te volvería a elegir',anio:2026,clasificacion:'TP',imagen:foto(22),musica:tracks[4].src,cancion:tracks[4].titulo,sinopsis:'Tres episodios sobre la emoción de mirar nuestras fotos, cuidar el cariño y dejar espacio para los sueños. Una serie dedicada a ti, Oscar.',creditos:[['Para','Oscar'],['Con amor','Cada capítulo es para ti']],episodios:[
 ep('Una foto, tantas emociones','Una mirada a lo que sentimos al volver a las imágenes que guardamos con amor.',tracks[4],[
 [1,'Una fotografía parece pequeña.','Hasta que vuelves a mirarla con el corazón.'],[2,'Entonces aparecen las sonrisas.','Las miradas y las ganas de estar cerca.'],[3,'Cada gesto encuentra su lugar.','Cada imagen despierta algo distinto.'],[8,'Hay fotos que invitan a hacer una pausa.','A quedarnos un momento con lo que sentimos.'],[10,'Oscar, estas imágenes son para ti.','Para mirarlas con calma, acompañado de música.'],[14,'Sin tener que explicarlo todo.','Dejando que la emoción encuentre su camino.'],[19,'Un beso también puede contar una historia.','Una historia que se mira con ternura.'],[21,'Hoy me quedo con esa emoción.','Con las ganas de guardarla.'],[22,'Y con el cariño que inspira','volver a elegir una foto contigo.']]),
 ep('Elegirnos en los detalles','Una invitación a expresar el amor con tiempo, atención y gestos que hagan bien.',tracks[1],[
 [18,'Elegir el cariño también es cuidarlo.','Darle un lugar en los detalles.'],[6,'Escuchar con atención.','Preguntar cómo se siente el otro.'],[7,'Hablar con sinceridad.','Dejar espacio para entendernos.'],[11,'Compartir una sonrisa','cuando el día necesita un poco de luz.'],[12,'No dejar que la prisa','se lleve todo el tiempo para estar cerca.'],[13,'Encontrar motivos para agradecer.','Aunque parezcan muy pequeños.'],[15,'Oscar, deseo que el amor se sienta','como compañía y tranquilidad.'],[17,'Que haya ternura en las palabras.','Y cuidado en los hechos.'],[20,'Que cada detalle encuentre una forma','de decirte: eres importante para mí.']]),
 ep('Que sigan los sueños','El futuro como un deseo compartido: más calma, más ilusión y nuevos recuerdos.',tracks[3],[
 [4,'Todavía hay páginas por escribir.','Y deseos que vale la pena cuidar.'],[5,'Que tengas ilusión por tus metas.','Y confianza para dar el siguiente paso.'],[9,'Que los logros traigan alegría.','Y ganas de compartirla.'],[16,'Que haya tiempo para descansar.','Para disfrutar la compañía sin prisa.'],[14,'Que encontremos más ocasiones','para sonreír juntos.'],[18,'Que el cariño conserve su ternura.','Y crezca con paciencia y respeto.'],[19,'No sé cómo será cada capítulo.','Pero me ilusiona imaginar cosas buenas.'],[21,'Oscar, este regalo termina con un deseo:','que nunca te falten amor y motivos para seguir.'],[22,'Aquí se cierran los créditos.','Que sigan los sueños y los momentos bonitos.']]) ]}
 ];
 c.extras=[{titulo:'Una mirada contigo',img:foto(1),texto:'Hay imágenes que invitan a detener el tiempo y disfrutar la cercanía.'},{titulo:'Cariño en las manos',img:foto(18),texto:'Una forma sencilla de expresar lo que sentimos, con ternura.'},{titulo:'Sonrisas compartidas',img:foto(15),texto:'Lo bonito también está en celebrar un instante y querer guardarlo.'},{titulo:'Lo que viene',img:foto(22),texto:'Deseos de más compañía, más calma y más recuerdos para mirar con amor.'}];
 const carta=['Oscar:',
 'Quise regalarte un lugar al que puedas volver para mirar nuestras fotografías y escuchar estas canciones. A veces una imagen despierta muchas emociones y una melodía ayuda a expresar lo que cuesta decir. Este regalo reúne esas dos formas de acercarme a ti.',
 'Hay algo muy bonito en detenerme frente a una foto contigo. Ver una sonrisa, una mirada o un beso y dejar que el cariño encuentre sus palabras. No hace falta ponerle una fecha a esta dedicatoria: hoy simplemente quiero que sepas que hay amor en ella.',
 'Gracias por inspirar estas películas. Por ser la persona a quien quiero dedicarle estas imágenes y estas canciones. Me gusta pensar que cada una puede hacerte llegar un poco de lo que siento, como un abrazo que puedes abrir desde la pantalla.',
 'Deseo que te sientas querido, escuchado y valorado. Que el afecto se note en los detalles y que siempre haya espacio para hablar con sinceridad. Quiero cuidar la manera de acompañarte: con atención, con respeto y con ternura.',
 'Cuando pienso en lo que viene, me ilusionan las cosas sencillas. Más tiempo para compartir, más conversaciones sin prisa, más motivos para sonreír. También deseo que tus sueños tengan lugar y que encuentres ánimo para seguir construyendo lo que es importante para ti.',
 'Ojalá sepamos darle tiempo a lo que nos hace bien. Agradecer las alegrías, cuidar las palabras y recordar que el amor también se expresa con hechos pequeños. No necesito prometer un futuro perfecto para desear uno lleno de cariño.',
 'En estas fotografías quedan gestos que quiero mirar con amor. En estas canciones quedan palabras que hoy te dedico. Y en este regalo queda una intención sencilla: hacerte sonreír y recordarte lo importante que eres para mí.',
 'Oscar, te volvería a elegir es el nombre de esta serie y también una forma bonita de cerrar estas palabras. Que sigan los sueños, la ternura y las ganas de escribir nuevos capítulos.\n\nCon todo mi amor.'].join('\n\n');
 c.final={titulo:'Oscar, esta carta es para ti',imagen:foto(18),sinopsis:'Cinco preguntas, unas palabras con amor y el video de un momento compartido.',preguntas:['¿Qué sentiste al ver estas fotos y escuchar las canciones?','¿Qué imagen de este regalo te hizo sonreír más?','¿Qué detalle te hace sentir querido y acompañado?','¿Qué sueño te ilusiona para los próximos capítulos?','¿Qué te gustaría decir después de ver este regalo?'],carta:()=>carta};
 c.creditos=[['Para','Oscar'],['Hecho de','Nuestras fotografías, música y amor'],['Banda sonora',tracks.map(t=>t.titulo).join(' · ')],['El deseo','Seguir cuidando lo bonito'],['Con todo mi amor','Este regalo es para ti']];
 c.postCreditos={imagen:foto(19),etiqueta:'TODAVÍA QUEDAN MUCHOS CAPÍTULOS',texto:'Oscar, que nunca nos falten motivos para sonreír.',anuncio:'Lo bonito continúa',subtitulo:'Con amor, con calma y con ilusión.',sorpresa:'Vuelve a estas fotos cuando quieras. Aquí queda una forma de decirte cuánto cariño inspira compartir un momento contigo.'};
})();
