window.addEventListener('DOMContentLoaded',()=>{
  const block=document.getElementById('videoBlock');
  if(block){
    const section=document.createElement('section');section.style.cssText='margin:2rem 0';
    section.innerHTML='<h2 class="section-title">Nuestra canción</h2><p>Una canción para acompañar esta historia, también en su versión completa.</p><audio controls preload="metadata" style="width:100%" src="assets/audio/cancion-personalizada-completa.mp3"></audio>';
    block.append(section);
  }
});
