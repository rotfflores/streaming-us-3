/* Patricia Macías Reyes / Flaquita · Paquete de $79 · Copia independiente. */
window.TDN = (() => {
 const foto=n=>`assets/fotos/foto-${String(n).padStart(2,'0')}.webp`, portada=n=>`assets/fotos/portada-${n}.webp`;
 const ambiente=n=>({img:`assets/ambiente/${n}.webp`,ambientacion:true});
 const paisaje=n=>({img:`assets/ambiente/${n}.mp4`,poster:`assets/ambiente/${n}.webp`,ambientacion:true});
 const temas={elvis:'Can’t Help Falling in Love — Elvis Presley',bruno:'Just the Way You Are — Bruno Mars',onedirection:'You & I — One Direction',lany:'you! — LANY',taylor:'Lover — Taylor Swift'};
 const musica=k=>({musica:`assets/audio/${k}.mp3`,cancion:temas[k]});
 const creditos=[['Para','Patricia Macías Reyes · Flaquita'],['Dedicatoria','Con todo mi amor']];
 const episodio=(titulo,descripcion,k,imagen,rows)=>({titulo,descripcion,imagen,duracion:rows.length*14,...musica(k),escenas:rows.map(([m,...texto])=>({...typeof m==='number'?{img:foto(m)}:m,texto}))});
 const pelicula=(num,titulo,k,sinopsis,rows)=>({num,tipo:'pelicula',titulo,sinopsis,imagen:portada(num),anio:2026,clasificacion:'TP',top10:num===0,...musica(k),creditos,episodios:[episodio(titulo,sinopsis,k,portada(num),rows)]});
 const temporadas=[
 pelicula(0,'Mi lugar favorito es contigo','elvis','Flaquita, una película para mirar nuestros recuerdos y decirte cuánto significas para mí.',[
 [1,'Flaquita, entre todo lo que cabe en una fotografía,','mi parte favorita es encontrarnos juntos.'],
 [2,'Un gesto juguetón, una sonrisa sin ensayo.','Me encanta que también exista esta versión de nosotros.'],
 [3,'Hay imágenes en las que quisiera quedarme un rato.','Mirarte, acercarme y agradecer que estemos aquí.'],
 [4,'Contigo también quiero esos momentos divertidos,','los que terminan en una foto y una sonrisa.'],
 [5,'No necesito que todos los días sean extraordinarios.','Quiero aprender a disfrutar el tiempo que compartimos.'],
 [paisaje('atardecer'),'Me gustaría regalarte más ratos sin prisa.','Más presencia, más atención, más cariño.'],
 [6,'Esta canción es para ti, Patricia.','Y estas imágenes, un abrazo al que puedas volver.']]),
 pelicula(1,'Así sonríe mi mundo','bruno','Una dedicatoria a tu sonrisa, tu compañía y a lo bonito de ser tú.',[
 [7,'Flaquita, ojalá puedas verte con el cariño','con el que estoy preparando este regalo.'],
 [8,'Me gusta poder detener el tiempo así:','una foto, nosotros y un momento que se queda.'],
 [9,'Hay ternura en los gestos pequeños.','En acercarme a ti y querer darte un beso más.'],
 [10,'Me alegra encontrar tu sonrisa entre estas imágenes.','Quiero seguir buscando motivos para verla.'],
 [ambiente('cielo'),'Deseo que a mi lado te sientas querida,','escuchada y libre de ser tú.'],
 [11,'No hace falta una ocasión especial para admirarte.','También quiero decírtelo en los días comunes.'],
 [12,'Así, tal como eres, tienes un lugar muy bonito en mi corazón.','Flaquita, esta película lleva tu nombre.']]),
 pelicula(2,'Gracias por nuestros ratitos','onedirection','Cafés, besos y mesas compartidas: lo sencillo también merece su propia película.',[
 [13,'Una mesa, algo rico y nosotros.','A veces lo bonito tiene una forma muy sencilla.'],
 [14,'Un beso que quedó guardado en una foto.','Me gusta tener maneras de volver a estos ratitos.'],
 [15,'Gracias por ser la persona a quien quiero dedicar','estas canciones y todas estas palabras.'],
 [16,'Me gusta mirar hacia adelante e imaginarte cerca.','Con espacio para compartir y también para escucharnos.'],
 [17,'Quiero cuidar eso que construimos al estar juntos.','Los detalles, las conversaciones, las ganas de acercarnos.'],
 [paisaje('olas'),'Que mi gratitud también se note en lo que hago:','en hacer tiempo para ti y aprender a acompañarte.'],
 [18,'Gracias por ocupar este lugar en mi vida, Flaquita.','Quisiera seguir sumando recuerdos contigo.']]),
 pelicula(3,'Lo que sueño a tu lado','taylor','Una mirada al futuro como un deseo: acompañarnos, reír y construir a nuestro ritmo.',[
 [19,'Quiero más momentos que nos hagan sonreír.','Más ocasiones para disfrutar de estar cerca.'],
 [20,'Me ilusiona lo que aún podemos compartir.','Sin tener que escribir hoy todas las respuestas.'],
 [21,'Deseo más conversaciones frente a una mesa.','Más tiempo para contarnos cómo nos sentimos.'],
 [22,'Quiero celebrar lo que te entusiasma.','Escuchar tus metas y encontrar cómo acompañarte.'],
 [ambiente('horizonte'),'Ojalá hagamos espacio para los sueños de ambos.','Para los individuales y los que elijamos compartir.'],
 [23,'Me gustaría seguir encontrando planes contigo.','Sencillos o grandes, pero elegidos entre los dos.'],
 [24,'Flaquita, el futuro me ilusiona más','cuando imagino que lo construimos con cariño.']]),
 {num:4,tipo:'serie',titulo:'Nuestro siguiente capítulo',imagen:portada(4),anio:2026,clasificacion:'TP',...musica('lany'),creditos,sinopsis:'Tres capítulos de amor, gratitud y deseos para los días que vienen.',episodios:[
 episodio('Un ratito más contigo','Hacer tiempo para nosotros.','lany',foto(25),[
 [25,'Hay besos que una foto nos deja volver a mirar.','Y ganas de acercarme que ninguna pantalla puede guardar.'],
 [26,'Quiero seguir teniendo ratitos así contigo.','Sin que el reloj sea lo más importante.'],
 [paisaje('atardecer'),'Que no nos falten la curiosidad por el otro,','las conversaciones largas y la ternura.'],
 [27,'A veces basta sentarnos cerca.','Compartir algo y disfrutar nuestra compañía.'],
 [ambiente('cielo'),'Flaquita, este capítulo es una invitación:','hagamos espacio para nosotros.']]),
 episodio('El cariño se cuida','Deseos de escucharnos y querernos bien.','onedirection',foto(28),[
 [28,'Quiero que sientas mi cariño en los detalles.','En la atención y en las ganas de estar presente.'],
 [29,'Que podamos hablar de lo que necesitamos.','Escucharnos con paciencia y con respeto.'],
 [ambiente('horizonte'),'Deseo celebrar tus alegrías contigo','y acompañarte en las metas que tú elijas.'],
 [paisaje('olas'),'Que sepamos hacer una pausa cuando haga falta.','Y encontrar las palabras para acercarnos.'],
 [{img:foto(3)},'No necesito prometer una historia perfecta.','Quiero poner de mi parte para cuidar lo que compartimos.']]),
 episodio('Que sigan las cosas bonitas','Una página abierta para nuestros próximos recuerdos.','taylor',foto(30),[
 [30,'Mira cuánto cariño puede caber en una foto.','Quiero que sigamos encontrando momentos para guardarlo.'],
 [paisaje('atardecer'),'Me ilusionan los planes que aún podemos elegir.','Los que nos hagan bien y nos emocionen a los dos.'],
 [ambiente('cielo'),'Que disfrutemos lo que tenemos hoy','mientras vamos descubriendo qué queremos construir.'],
 [{img:foto(18)},'Flaquita, ojalá nos esperen muchos abrazos.','Muchas sonrisas y ganas de seguir eligiéndonos.'],
 [{img:foto(1)},'La serie termina aquí por ahora.','Mis ganas de vivir cosas bonitas contigo siguen.']])]},
 ];
 return {
 pareja:{nombreA:'',nombreB:'Flaquita',nombreCompletoA:'',nombreCompletoB:'Patricia Macías Reyes',apodo:'Flaquita',apodos:['Flaquita'],fechaInicio:'',anioInicio:'',anios:0,ciudad:'',viajes:[],suenos:['Compartir más tiempo de calidad','Escucharnos y cuidarnos','Acompañar las metas de ambos']},
 fotos:{hero:'assets/fotos/hero.webp',perfilB:'assets/fotos/perfil.webp',t0:foto(1),t1:foto(7),t2:foto(13),t3:foto(18),t4:foto(25),t5:foto(30)},
 media:{intro:'assets/audio/intro.mp3',temporadas:temporadas.map(t=>t.musica),canciones:Object.values(temas),videoFinal:'assets/video/para-flaquita.mp4',audioRemitente:''},
 acceso:{demo:false,cualquierClave:false,password:'404c10bd787361ea39c155ee8a4dbb3fda4a611fbd725123ea92ea9c3c1338d5',pistaPassword:'Tu apodo cariñoso, en minúsculas.',estreno:''},
 notificacion:{whatsapp:'524641071106',email:'',endpoint:''},
 sitio:{titulo:'Flaquita',url:'https://streaming-us-3.rotfstudio.com/patricia-flaquita/',coincidencia:100,clasificacion:'TP',clasificacionTexto:'Amor, recuerdos y sueños',heroTag:'PARA PATRICIA MACÍAS REYES',heroTop:'Flaquita, tú eres mi estreno favorito',sinopsis:'Nuestros besos, nuestras sonrisas y esos ratitos que merecen volver a verse. Cuatro películas, una serie y cinco canciones para decirte cuánto te quiero y lo que me ilusiona construir contigo.',generos:['Romance','Recuerdos','Nuestros sueños'],filaRecomendada:temporadas[0].titulo},
 temporadas,
 extras:[{titulo:'Nuestros ratitos',img:foto(13),texto:'Una mesa compartida también puede guardar un recuerdo enorme.'},{titulo:'Un horizonte por soñar',img:'assets/ambiente/horizonte.webp',texto:'Un paisaje ilustrativo para acompañar lo que todavía podemos imaginar juntos.'}],
 final:{titulo:'Para ti, mi Flaquita',imagen:portada(5),sinopsis:'Un abrazo en palabras para Patricia.',preguntas:['¿Qué fotografía te hizo sonreír más?','¿Qué canción te gustaría dedicarme?','¿Qué detalle te hace sentir más querida?','¿Qué sueño te ilusiona compartir conmigo?','¿Qué plan sencillo te gustaría que hiciéramos juntos?'],carta:()=>[
 'Patricia, mi Flaquita:',
 'Quise regalarte un lugar donde pudiéramos detenernos un momento. Mirar nuestras fotos, escuchar una canción y volver a encontrarnos en esas sonrisas que quedaron guardadas. Un detalle que pudieras abrir con calma y al que pudieras volver cuando quisieras.',
 'Me gusta vernos en estas imágenes: compartiendo una mesa, acercándonos para una selfie, dándonos un beso. Cada foto tiene algo que ninguna otra puede repetir. Tú sabes todo lo que existe alrededor de ella; yo quería darle un espacio bonito para que no se quedara perdida entre tantas otras.',
 'Gracias por estar en mi vida, Flaquita. Por ser la persona en quien pienso al preparar este regalo. Quisiera que cada película te hiciera sentir querida y que estas palabras alcanzaran a expresar un poquito de todo el cariño con el que las estoy dedicando.',
 'Quiero aprender a cuidar mejor lo que compartimos. Hacer tiempo para escucharte, decir gracias sin dejarlo para después y demostrarte lo que siento en los detalles cotidianos. Me gustaría que a mi lado encontraras respeto, ternura y espacio para ser tú.',
 'Cuando pienso en lo que viene, me emocionan cosas sencillas: otra salida, otra conversación sin prisa, otra foto que algún día queramos volver a mirar. También quiero conocer lo que sueñas, alegrarme por tus pasos y acompañarte en las metas que tú decidas elegir.',
 'No hace falta que hoy tengamos escrito todo el futuro. Me ilusiona que podamos ir construyéndolo a nuestro ritmo, hablando con honestidad y encontrando planes que nos hagan bien a los dos. Ojalá nunca perdamos las ganas de reír juntos y de acercarnos un poquito más.',
 'Patricia, este regalo se queda aquí como un abrazo. Para recordarte lo especial que eres para mí y las ganas que tengo de seguir sumando momentos contigo. Mi Flaquita, te quiero muchísimo.',
 'Con todo mi amor.'
 ].join('\n\n')},
 creditos:[...creditos,['Banda sonora',Object.values(temas).join(' · ')],['Fotografías','30 recuerdos proporcionados para este regalo'],['Paisajes ilustrativos','Pexels · fuentes documentadas en el pedido'],['Cierre','Montaje de nuestras fotografías']],
 postCreditos:{imagen:foto(18),etiqueta:'ESCENA POST-CRÉDITOS',texto:'Mi Flaquita, después de la última canción todavía me quedan ganas de darte otro beso.',anuncio:'Lo más bonito sigue',subtitulo:'Tú, yo y los recuerdos que aún podemos crear.',sorpresa:'Este abrazo en palabras es para ti.'}
 };
})();
