// Ampliación aditiva. Los datos y archivos de la experiencia anterior permanecen intactos.
(() => {
  const c = window.TDN;
  const foto = (cap, n) => cap===8 && n>1
    ? `assets/historia-60/homenaje-${({2:'hugo',3:'ed',4:'delfina',5:'ernesto'})[n]}.webp`
    : `assets/historia-60/cap${cap}-${String(n).padStart(2,'0')}.webp`;
  const tracks = [
    {musica:'assets/historia-60/contigo.mp3',cancion:'Contigo'},
    {musica:'assets/historia-60/toda-una-vida.mp3',cancion:'Toda una vida'},
    {musica:'assets/historia-60/all-those-years-ago.mp3',cancion:'All Those Years Ago — George Harrison'}
  ];
  const ep = (titulo, descripcion, cap, rows, music=2) => ({
    titulo, descripcion, duracion:Math.max(90,rows.length*15), ...tracks[music],
    escenas:rows.map(([n,a,b,src])=>({img:foto(src||cap,n),texto:[a,b]}))
  });
  const credits = [['En memoria de','Don Sé, Doña Reyna y Hugo'],['Una historia familiar','De Tlacotepec de Benito Juárez a Puebla'],['60 años de historia','1966–2026']];
  const film = (num, cap, titulo, descripcion, rows, cover, music=2) => ({
    num, tipo:'pelicula', titulo:`${cap}. ${titulo}`, anio:'1966–2026', clasificacion:'TP',
    imagen:foto(cap===5?1:cap,cover), ...tracks[music], sinopsis:descripcion,
    creditos:credits, episodios:[ep(titulo,descripcion,cap,rows,music)], capituloHistoria:cap
  });
  const films = [
    film(5,1,'El viaje y las maletas llenas de sueños',
      '1966: Don Sé y Doña Reyna dejan Tlacotepec de Benito Juárez y llegan a Puebla con once hijos. Aquí comienza la historia de estos sesenta años.',[
      [2,'Nuestra historia tiene raíces en Tlacotepec de Benito Juárez, Puebla.','Allí comienza el camino de Don Sé y Doña Reyna.'],
      [5,'En 1966 tomaron una decisión que cambiaría la vida de todos:','dejar su tierra para empezar de nuevo en Puebla capital.'],
      [1,'No hicieron el viaje solos. Once hijos iban con ellos:','Pepe, Hugo, Javier, Irasema, Oralia y Miriam…'],
      [4,'Cande, Serafín, José Carlos, Renán y Joel.','Una familia entera frente a una ciudad por conocer.'],
      [3,'Tlacotepec quedaba atrás, pero sus raíces venían con nosotros.','El origen conservaba su lugar en el corazón.'],
      [5,'No traían riquezas: traían la fuerza para comenzar.','Sesenta años después, seguimos agradeciendo aquella valentía.']
    ],5,0),
    film(6,2,'Donde comen once, comen catorce',
      'La familia crece en Puebla: nacen Martha y Víctor, y Miguel llega a los siete años para convertirse en el hermano catorce.',[
      [1,'Puebla nos recibió con dificultades y con esperanza.','Había que aprender a vivir en una ciudad nueva.'],
      [2,'Una vez instalados llegaron dos integrantes más:','Martha y Víctor, nacidos ya en Puebla.'],
      [4,'Y en aquella casa todavía había espacio para alguien más.','Miguel, hijo de la tía Ángela, llegó a los siete años.'],
      [5,'Miguel creció con nosotros hasta el día en que se casó.','En nuestra historia tiene el lugar del hermano catorce.'],
      [3,'Once llegaron de Tlacotepec; tres se sumaron en Puebla.','Catorce hermanos y una misma pertenencia.'],
      [5,'Al frente de esa familia enorme, dos padres incansables:','Don Sé y Doña Reyna, haciendo lugar para todos.']
    ],5,1),
    film(7,3,'Los siete que abrieron brecha',
      'Un reconocimiento a Pepe, Hugo, Javier, Irasema, Oralia, Miriam y Cande: los mayores que ayudaron a sostener la casa y abrir camino.',[
      [1,'Al llegar a la ciudad no había un camino trazado.','La familia tuvo que construirlo con esfuerzo.'],
      [7,'Papá y Mamá no lo hicieron solos.','Los siete mayores estuvieron ahí para ayudar.'],
      [2,'Pepe, Hugo y Javier;','Irasema, Oralia, Miriam y Cande.'],
      [3,'Les tocó crecer pronto.','Ayudaron a sostener la casa y a cuidar a los pequeños.'],
      [4,'También fueron abriendo puertas','para la escuela y el trabajo en Puebla.'],
      [5,'Los que venían detrás encontraron apoyo','en lo que sus hermanos mayores habían construido.'],
      [6,'Hoy les damos un lugar especial en este relato.','Su esfuerzo también hizo posible nuestra historia.'],
      [8,'Gracias a los siete que abrieron brecha.','Su huella forma parte del camino de todos.']
    ],7),
    film(8,4,'El arte de multiplicar el pan',
      'La vida cotidiana de dieciséis personas: trabajo, ingenio y el amor de dos padres para que siempre hubiera lugar en la mesa.',[
      [1,'Una casa de catorce hijos y dos padres.','Dieciséis vidas compartiendo lo cotidiano.'],
      [3,'Mantener a una familia así requería esfuerzo todos los días.','Había que estirar las cuentas hasta el último centavo.'],
      [2,'Ollas grandes y una mesa para compartir.','La comida era también una manera de reunirnos.'],
      [4,'Las mañanas traían filas para el baño','y todo lo que hacía falta organizar en una casa tan llena.'],
      [5,'En esas mesas y reuniones reconocemos lo que permanece:','la alegría de encontrar un lugar junto a los nuestros.'],
      [3,'Don Sé y Doña Reyna nos enseñaron con su ejemplo.','El ingenio y el amor ayudaban a que alcanzara para todos.']
    ],3),
    film(9,5,'Entre Tlacotepec y Puebla',
      'Nuestras raíces: volvemos a las imágenes de los capítulos 1 y 2 para recordar el origen y la ciudad donde creció la familia.',[
      [2,'Nuestra brújula siempre vuelve a Tlacotepec.','Allí están las raíces de esta historia.',1],
      [3,'La Feria de los Pájaros, el día de plaza,','el Señor del Calvario y la barbacoa: recuerdos de nuestro origen.',1],
      [1,'Aprendimos a recorrer Puebla y a vivir a su ritmo.','La capital se convirtió también en nuestra ciudad.',2],
      [2,'El viaje de 1966 unió para siempre esos dos lugares.','Cambiar de ciudad no borró de dónde veníamos.',2],
      [4,'En Puebla la familia siguió creciendo.','La memoria de Tlacotepec encontró un nuevo hogar.',1],
      [5,'Llevamos nuestras raíces a florecer en tierra poblana.','Dos lugares, una misma historia familiar.',2]
    ],2,0),
    film(10,6,'La escuela de la vida',
      'Travesuras y complicidad: juegos, música, baile y celebraciones en una casa donde siempre había con quién compartir.',[
      [1,'Crecer entre catorce hermanos fue una escuela de vida.','Siempre había compañía para jugar, discutir y volver a encontrarnos.'],
      [2,'Las amistades, las chicas de la 17, la escuela,','las novias y los novios también forman parte de nuestros recuerdos.'],
      [3,'El Ballet Folklórico de Puebla y El Árbol de la Vida','tienen su lugar en esta memoria compartida.'],
      [4,'El Coro de la UAP y los Niños Cantores de Puebla:','la música también acompaña nuestra historia.'],
      [5,'Entre risas y regaños aprendimos a convivir.','La complicidad se fue haciendo hermandad.'],
      [6,'Los cumpleaños de Mamá y Papá nos reunían.','Siempre había razones para celebrar su vida.'],
      [7,'Navidad, Año Nuevo, reuniones y fiestas.','Cada encuentro fue sumando recuerdos.'],
      [8,'También llegaron las bodas y nuevas etapas.','El tiempo pasó; el lazo entre hermanos permanece.']
    ],1),
    film(11,7,'Cada quien formó su nido',
      'Los catorce toman rumbos propios. La familia suma parejas, nuevos hogares y distintas maneras de construir una vida.',[
      [1,'Con los años, los catorce emprendimos el vuelo.','El árbol familiar comenzó a extender sus ramas.'],
      [2,'Cada quien fue construyendo su vida.','Caminos distintos, unidos por el mismo origen.'],
      [3,'Casi todos formaron hogar con pareja e hijos.','Martha construyó su familia al lado de su esposo.'],
      [4,'Víctor hizo su hogar a su propio estilo,','con la compañía inseparable de su gato Ramsés.'],
      [5,'Se fueron sumando Ceci, Lupe, Delfina, Arturo,','Hugo, Emilio y Ernesto…'],
      [6,'Lucy, Alejandra, Ana, Blanca, Maritza y Ed.','La familia fue haciendo espacio para nuevos afectos.'],
      [7,'Aunque cada quien tiene su techo,','el corazón sigue regresando al mismo origen.']
    ],2),
    film(12,8,'Los que nos cuidan desde el cielo',
      'En memoria de Don Sé, Doña Reyna, nuestro hermano Hugo y nuestros cuñados Delfina, Ernesto y Ed. El cariño que dejaron sigue entre nosotros.',[
      [1,'Hoy celebramos sesenta años de historia.','También nos detenemos a recordar a quienes nos hacen falta.'],
      [1,'Don Sé y Doña Reyna ya descansan.','Su ejemplo sigue acompañando la vida de nuestra familia.'],
      [2,'Recordamos con cariño a nuestro hermano Hugo,','que se nos adelantó en el camino.'],
      [4,'Recordamos también a nuestra cuñada Delfina.','Su lugar permanece en la memoria y el cariño de la familia.'],
      [5,'A nuestro cuñado Ernesto, lo recordamos con cariño.','Su recuerdo sigue formando parte de nuestra historia.'],
      [3,'Y a nuestro cuñado Ed, que también se nos adelantó.','Lo llevamos con nosotros en el afecto y los recuerdos compartidos.'],
      [1,'Don Sé, Doña Reyna, Hugo, Delfina, Ernesto y Ed:','su recuerdo tiene un lugar en cada reunión familiar.'],
      [1,'Gracias por tanta vida sembrada.','Siguen presentes en lo que aprendimos de ustedes.']
    ],1)
  ];
  films[7].creditos=[['En memoria de','Don Sé, Doña Reyna, Hugo, Delfina, Ernesto y Ed'],...credits.slice(1)];
  const legacy = {
    num:13,tipo:'serie',titulo:'9. Sesenta años después: nietos y bisnietos',anio:'1966–2026',clasificacion:'TP',
    imagen:foto(9,4),...tracks[2],sinopsis:'El último capítulo del relato: de aquellos once viajeros y los tres que se sumaron, a las generaciones que hoy celebran su legado.',creditos:credits,capituloHistoria:9,
    episodios:[
      ep('El árbol que siguió creciendo','Hijos, nietos y bisnietos: el alcance de aquel nuevo comienzo.',9,[
        [7,'En 1966 comenzó una nueva etapa para nuestra familia.','Sesenta años después podemos mirar lo mucho que creció.'],
        [1,'Don Sé y Doña Reyna viajaron con once hijos.','Su decisión abrió un camino para las generaciones siguientes.'],
        [2,'Martha, Víctor y Miguel completaron los catorce.','Cada uno tiene un lugar propio en esta historia.'],
        [3,'Los años trajeron nuevos hogares y nuevos integrantes.','La familia siguió encontrando maneras de reunirse.'],
        [4,'Hoy celebramos también a los nietos y bisnietos.','Ellos llevan esta memoria hacia adelante.'],
        [5,'El árbol tiene muchas ramas y una raíz compartida.','De Tlacotepec a Puebla, una historia que sigue creciendo.']
      ]),
      ep('Gracias por estos sesenta años','Una dedicatoria familiar a Don Sé y Doña Reyna, con la memoria puesta en el futuro.',9,[
        [6,'1966–2026. Sesenta años de esfuerzo y de unión.','Hoy nos reunimos alrededor de esa memoria.'],
        [8,'Gracias, Mamá, por tu vida y tu ejemplo.','Tu recuerdo sigue acompañando a la familia.'],
        [2,'Gracias, Papá, por la valentía de empezar de nuevo.','Aquel viaje sigue dando frutos.'],
        [9,'Recordarlos es también compartir su historia','con quienes llegaron después.'],
        [4,'Que los hijos, nietos y bisnietos conserven estas raíces.','Que siempre haya tiempo para volver a encontrarnos.'],
        [5,'La historia de Tlacotepec a Puebla continúa.','Don Sé y Doña Reyna: sesenta años de historia.']
      ])
    ]
  };
  const companion = {
    num:14,tipo:'serie',titulo:'Raíces que nos reúnen',anio:'1966–2026',clasificacion:'TP',imagen:foto(3,7),...tracks[1],
    sinopsis:'Dos miradas al álbum familiar: los lugares que llevamos con nosotros y los encuentros que mantienen viva la memoria.',creditos:credits,
    episodios:[
      ep('Dos ciudades en el corazón','Un recorrido por las imágenes de Tlacotepec y Puebla.',1,[
        [2,'Volver a mirar un lugar también es recordar.','Tlacotepec conserva el comienzo de esta historia.'],
        [3,'Sus calles y sus tradiciones','tienen un sitio en nuestra memoria.'],
        [1,'Puebla fue el escenario del nuevo comienzo.','Allí crecieron nuestros caminos.',2],
        [3,'Con el tiempo aprendimos a hacerla nuestra.','Y allí se extendió el árbol familiar.',2],
        [5,'Entre el lugar de origen y el hogar que construimos','vive la historia de Don Sé y Doña Reyna.',2],
        [4,'Estas fotografías nos invitan a volver al principio.','A recordar la decisión que hizo posible lo que vino después.']
      ],0),
      ep('Un lugar en la mesa','Un álbum de encuentros para agradecer la compañía de la familia.',4,[
        [2,'Hay recuerdos que vuelven al reunirnos.','Una mesa compartida puede abrir muchas conversaciones.'],
        [5,'Las fotografías conservan esos encuentros.','Cada una guarda un instante de nuestra vida familiar.'],
        [7,'También los cumpleaños nos invitan a recordar','y a celebrar el tiempo compartido.',6],
        [7,'En cada etapa se fueron sumando nuevas historias.','El álbum nos ayuda a conservarlas.',7],
        [4,'Que sigamos contando lo vivido','a quienes hoy forman parte de la familia.',9],
        [1,'Y que nunca falte un lugar para agradecer','a quienes nos enseñaron a hacer espacio para todos.',8]
      ],1)
    ]
  };
  const games = [
    {tipo:'quiz',pregunta:'¿En qué año comenzó el viaje de Tlacotepec a Puebla?',opciones:['1966','1976','1986'],correcta:0,ok:'1966: el comienzo de estos sesenta años.'},
    {tipo:'puzzle',imagen:foto(1,5)},
    {tipo:'sopa',palabras:['PUEBLA','REYNA','FAMILIA','RAICES','HERMANOS','MIGUEL']},
    {tipo:'completar',frase:'Donde comen once, comen ___.',opciones:['catorce','cinco','dos'],correcta:0,ok:'Catorce hermanos, un mismo hogar.'},
    {tipo:'adivinanza',texto:'Llegué a los siete años, soy hijo de la tía Ángela y me convertí en el hermano catorce. ¿Quién soy?',respuestas:['miguel'],pista:'Mi nombre empieza con M.',ok:'Miguel, el hermano catorce.'},
    {tipo:'ordenar',eventos:['Las raíces en Tlacotepec de Benito Juárez','El viaje a Puebla en 1966 con once hijos','La familia crece hasta los catorce hermanos','Los nietos y bisnietos celebran los sesenta años'],ok:'Un camino que sigue uniendo generaciones.'}
  ];
  films.slice(0,6).forEach((t,i)=>t.episodios[0].interaccion=games[i]);
  c.temporadas.push(...films,legacy,companion);
  c.paquete=199;
  window.TDNHistoria60={foto,tracks,films,legacy,companion};
})();

window.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.nav-links');
  if(!nav) return; // Respeta el acceso y las pantallas originales.
  const h=window.TDNHistoria60, c=window.TDN;
  const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  for(const [title,url] of [['60 años','historia.html'],['Canciones','canciones.html'],['Recuerdos','recuerdos.html']]){
    const li=document.createElement('li');const a=document.createElement('a');a.href=url;a.textContent=title;li.append(a);nav.append(li);
    const drawer=document.querySelector('.drawer');
    if(drawer){const link=a.cloneNode(true);drawer.insertBefore(link,drawer.querySelector('a[href="final.html"]'));}
  }
  const page=document.body.dataset.ampliacion;
  const photo=(cap,n)=>h.foto(cap,n);
  const head=(k,t,p)=>`<header class="h60-heading"><span>${k}</span><h1>${t}</h1><p>${p}</p></header>`;
  const banner=()=>`<section class="h60-banner"><img src="${photo(1,5)}" alt="Recuerdo de Don Sé y Doña Reyna"><div><span>UN NUEVO HOMENAJE FAMILIAR · 1966–2026</span><h2>Don Sé y Doña Reyna:<br>60 años de historia</h2><p>De Tlacotepec de Benito Juárez a Puebla. Nueve capítulos sobre el viaje, los catorce hermanos y las generaciones que siguen.</p><a class="btn btn-play" href="historia.html">Descubrir el homenaje</a></div></section>`;
  if(!page){
    const rows=document.querySelector('#rows');
    if(rows&&!location.search) rows.insertAdjacentHTML('afterbegin',banner());
    return;
  }
  const app=document.querySelector('#app');
  const search=document.querySelector('.search-box');
  search?.querySelector('input').addEventListener('input',e=>e.stopImmediatePropagation(),true);
  search?.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();location.href='index.html?q='+encodeURIComponent(search.querySelector('input').value)},true);
  const main=document.createElement('main');main.className='h60-page';
  if(page==='historia'){
    document.title='Don Sé y Doña Reyna · 60 años de historia';
    main.innerHTML=head('1966–2026 · HOMENAJE FAMILIAR','Don Sé y Doña Reyna','Sesenta años desde aquel viaje con once hijos. Una historia de raíces, esfuerzo y cariño que hoy comparten hijos, nietos y bisnietos.')+
      `<a class="btn btn-play" href="episodio.html?t=5&e=1">Comenzar el capítulo 1</a><div class="h60-chapters">${[...h.films,h.legacy].map(s=>`<a class="h60-chapter" href="temporada.html?t=${s.num}"><img src="${s.imagen}" alt="Recuerdo familiar del capítulo ${s.capituloHistoria}" loading="lazy"><div><span>CAPÍTULO ${s.capituloHistoria}${s.tipo==='serie'?' · DOS EPISODIOS':''}</span><h2>${esc(s.titulo.replace(/^\d+\. /,''))}</h2><p>${esc(s.sinopsis)}</p><b>Ver capítulo →</b></div></a>`).join('')}</div>
      <section class="h60-note"><h2>La memoria también se comparte</h2><p>En recuerdo de Don Sé, Doña Reyna, Hugo, Delfina, Ernesto y Ed. Con gratitud a Pepe, Hugo, Javier, Irasema, Oralia, Miriam y Cande, los siete mayores que ayudaron a abrir camino.</p><p>Once llegaron de Tlacotepec. Martha, Víctor y Miguel se sumaron en Puebla. Catorce hermanos, muchos caminos y un mismo origen.</p><a class="btn btn-gray" href="temporada.html?t=14">Ver la serie «Raíces que nos reúnen»</a></section>
      <div class="h60-links"><a href="recuerdos.html">Abrir el álbum familiar →</a><a href="canciones.html">Escuchar las canciones →</a><a href="index.html">Volver a Renan y Blanca Laura →</a></div>`;
  }else if(page==='canciones'){
    document.title='Canciones de nuestra historia';
    const old=c.media.temporadas.map((src,i)=>({musica:src,cancion:c.media.canciones[i]}));
    main.innerHTML=head('LA BANDA SONORA','Canciones de nuestra historia','Las canciones de Renan y Blanca Laura y las tres piezas que acompañan el nuevo homenaje familiar.')+
      `<h2>Don Sé y Doña Reyna · 60 años</h2><p class="h60-muted">Contigo y Toda una vida acompañan los dos primeros capítulos. All Those Years Ago acompaña el recorrido por la memoria familiar.</p><div class="h60-songs">${h.tracks.map((t,i)=>song(t,photo(i===2?8:i+1,i===2?1:5),'Canción completa proporcionada')).join('')}</div>
      <h2>Renan y Blanca Laura</h2><div class="h60-songs">${old.map((t,i)=>song(t,c.fotos['t'+i]||c.fotos.hero,'Fragmento de la experiencia original')).join('')}</div>`;
    main.addEventListener('play',e=>{if(e.target.tagName==='AUDIO')main.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
  }else if(page==='recuerdos'){
    document.title='Álbum de nuestros recuerdos';
    main.innerHTML=head('EL ÁLBUM FAMILIAR','Nuestros recuerdos','Fotografías completas para volver a mirar. Abre cualquier imagen para verla más grande.')+
      `<h2>Don Sé y Doña Reyna · 60 años de historia</h2>`;
    for(const [cap,count]of [[1,5],[2,5],[3,8],[4,5],[6,8],[7,7],[8,5],[9,9]]){
      main.insertAdjacentHTML('beforeend',`<section class="h60-album"><h3>Capítulo ${cap}</h3><div class="h60-photos">${Array.from({length:count},(_,i)=>photoButton(photo(cap,i+1),`Capítulo ${cap} · Recuerdo ${i+1}`)).join('')}</div></section>`);
    }
    main.insertAdjacentHTML('beforeend',`<p class="h60-muted">El capítulo 5 retoma fotografías de los capítulos 1 y 2.</p><h2>Renan y Blanca Laura · El álbum original</h2><div class="h60-photos">${Array.from({length:19},(_,i)=>photoButton(`assets/fotos/foto-${String(i+1).padStart(2,'0')}.webp`,`Recuerdo de Renan y Blanca Laura ${i+1}`)).join('')}${[1,2,3].map(i=>photoButton(`assets/fotos/gatito-0${i}.webp`,`Nuestros gatitos · Foto ${i}`)).join('')}</div><h2>Los videos de nuestra historia</h2><div class="h60-videos">${[1,2].map(i=>`<video controls playsinline preload="none" poster="assets/fotos/video-0${i}.jpg" src="assets/video/recuerdo-0${i}.mp4" aria-label="Recuerdo en video ${i}"></video>`).join('')}<video controls playsinline preload="none" poster="assets/fotos/recuerdo-familia.jpg" src="assets/video/recuerdo-familia-completo.mp4" aria-label="Video familiar completo"></video></div>`);
    const dialog=document.createElement('dialog');dialog.className='h60-dialog';dialog.innerHTML='<button aria-label="Cerrar fotografía" autofocus>×</button><img alt=""><p></p>';document.body.append(dialog);
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    main.onclick=e=>{const button=e.target.closest('[data-h60-photo]');if(!button)return;dialog.querySelector('img').src=button.dataset.h60Photo;dialog.querySelector('img').alt=button.dataset.caption;dialog.querySelector('p').textContent=button.dataset.caption;dialog.showModal()};
  }
  app.replaceChildren(main);
  // Marca únicamente el enlace de la página nueva, sin alterar los enlaces anteriores.
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===location.pathname.split('/').pop()));
  function song(t,img,note){return `<article class="h60-song"><img src="${img}" alt="" loading="lazy"><div><h3>${esc(t.cancion)}</h3><p>${note}</p><audio controls preload="none" src="${t.musica}" aria-label="${esc(t.cancion)}"></audio></div></article>`}
  function photoButton(src,caption){return `<button class="h60-photo" data-h60-photo="${src}" data-caption="${esc(caption)}"><img src="${src}" alt="${esc(caption)}" loading="lazy"><span>${esc(caption)}</span></button>`}
});
