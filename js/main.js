// 1) Si una imagen todavía no existe, muestra un recuadro que dice qué archivo poner
function ponerAviso(img){
  const d=document.createElement('div');
  d.className='ph';
  d.textContent='Poné acá la imagen: '+img.getAttribute('src');
  img.replaceWith(d);
}
document.querySelectorAll('img').forEach(img=>{
  if(img.complete && img.naturalWidth===0) ponerAviso(img); // ya falló antes de que corra este script
  else img.addEventListener('error',()=>ponerAviso(img));   // falla después
});

// 2) Resalta en el menú la sección que estás viendo
const links=[...document.querySelectorAll('nav ul a[href^="#"]')];
const obs=new IntersectionObserver(entradas=>{
  entradas.forEach(e=>{
    if(e.isIntersecting) links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id));
  });
},{rootMargin:'-45% 0px -50% 0px'}); // cuenta cuando la sección cruza la mitad de la pantalla
links.forEach(l=>{const s=document.querySelector(l.getAttribute('href')); if(s) obs.observe(s);});

// 3) Menú del celular: abre y cierra
const menu=document.querySelector('nav ul'), burger=document.querySelector('.burger');
if(burger){
  burger.addEventListener('click',()=>menu.classList.toggle('open'));
  menu.addEventListener('click',()=>menu.classList.remove('open'));
}
