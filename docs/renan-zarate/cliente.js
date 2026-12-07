window.addEventListener('DOMContentLoaded',()=>{
  const block=document.getElementById('videoBlock');
  if(block){
    const section=document.createElement('section');section.style.cssText='margin:2rem 0';
    section.innerHTML='<h2 class="section-title">Nuestra canción</h2><p>Una canción para acompañar esta historia, también en su versión completa.</p><audio controls preload="metadata" style="width:100%" src="assets/audio/cancion-personalizada-completa.mp3"></audio>';
    block.append(section);
    const family=document.createElement('section');family.className='family-revision';
    family.innerHTML=`<h2 class="section-title">Los seis, en familia</h2>
      <p>Renan, Blanca Laura, Ray, Diana, Natalia y Marcin. Cada uno tiene un lugar en esta historia.</p>
      <div class="family-gallery">
        <figure><img src="assets/fotos/foto-11.webp" alt="Los seis juntos frente a la catedral" loading="lazy"><figcaption>Qué alegría compartir el camino los seis.</figcaption></figure>
        <figure><img src="assets/fotos/foto-07.webp" alt="Recuerdo de los seis frente al Coliseo" loading="lazy"><figcaption>Una familia, muchos lugares por descubrir.</figcaption></figure>
        <figure><img src="assets/fotos/foto-13.webp" alt="Selfie de los seis en un viaje" loading="lazy"><figcaption>Natalia y Marcin ya son parte de la familia.</figcaption></figure>
      </div>
      <h2 class="section-title">Un recuerdo juntos</h2>
      <video class="family-video" src="assets/video/recuerdo-familia-completo.mp4" poster="assets/fotos/recuerdo-familia.jpg" controls playsinline preload="metadata" aria-label="Video familiar completo"></video>
      <h2 class="section-title">Manchas, Ronco y Elmer</h2>
      <p>Nuestros tres gatitos: la compañía que llena de vida nuestro hogar.</p>
      <div class="family-gallery cat-gallery">
        <figure><img src="assets/fotos/gatito-01.webp" alt="Uno de los gatitos de la familia, de pelaje blanco y negro" loading="lazy"></figure>
        <figure><img src="assets/fotos/gatito-02.webp" alt="Uno de los gatitos de la familia, gris sobre un sillón amarillo" loading="lazy"></figure>
        <figure><img src="assets/fotos/gatito-03.webp" alt="Uno de los gatitos de la familia, blanco y atigrado sobre una repisa" loading="lazy"></figure>
      </div>`;
    block.append(family);
  }
});
