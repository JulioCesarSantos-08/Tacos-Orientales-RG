import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js';
import { getFirestore, collection, onSnapshot } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js';
const config={apiKey:'AIzaSyBfVMPxDUSK6zmzDEOR733rNliC32ehXus',authDomain:'tacosorientales2026-ef7ab.firebaseapp.com',projectId:'tacosorientales2026-ef7ab',appId:'1:341276997712:web:993c7af867386c01ddf955'};
const app=getApps().length?getApp():initializeApp(config),db=getFirestore(app),auth=getAuth(app);
const slug=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const imagenes=new Map();let videos=[];
function pintarFotos(){document.querySelectorAll('[data-nombre]').forEach(el=>{const url=imagenes.get(slug(el.dataset.nombre));const original=el.querySelector('.producto-fotografia');let custom=el.querySelector('.foto-cloudinary');if(!url){custom?.remove();if(original)original.style.display='';return;}if(!custom){custom=document.createElement('div');custom.className='producto-fotografia foto-cloudinary';const img=document.createElement('img');img.loading='lazy';img.alt=el.dataset.nombre;custom.appendChild(img);el.insertBefore(custom,el.firstChild);}custom.querySelector('img').src=url;if(original&&original!==custom)original.style.display='none';el.classList.add('con-fotografia');});}
let carruselCleanup=null;
function pintarVideos(){
 if(carruselCleanup){carruselCleanup();carruselCleanup=null;}
 let host=document.getElementById('carruselMultimedia');
 if(!host){host=document.createElement('section');host.id='carruselMultimedia';host.className='carrusel-multimedia';const main=document.querySelector('main');if(main)main.prepend(host);else document.body.appendChild(host);}
 host.replaceChildren();if(!videos.length){host.hidden=true;return;}host.hidden=false;
 const titulo=document.createElement('h2');titulo.textContent='Conoce Tacos Orientales';host.appendChild(titulo);
 const panel=document.createElement('div');panel.className='carrusel-panel';host.appendChild(panel);
 const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.autoplay=true;video.playsInline=true;video.preload='metadata';video.controls=true;video.setAttribute('aria-label','Videos promocionales de Tacos Orientales');panel.appendChild(video);
 const barra=document.createElement('div');barra.className='carrusel-controles';host.appendChild(barra);
 const anterior=document.createElement('button');anterior.type='button';anterior.textContent='Anterior';barra.appendChild(anterior);
 const indicador=document.createElement('span');indicador.setAttribute('aria-live','polite');barra.appendChild(indicador);
 const siguiente=document.createElement('button');siguiente.type='button';siguiente.textContent='Siguiente';barra.appendChild(siguiente);
 let indice=0;let activo=true;const observer=new IntersectionObserver(entries=>{if(!activo)return;if(entries[0]?.isIntersecting){video.play().catch(()=>{});}else video.pause();},{threshold:.15});observer.observe(host);
 function mostrar(n){indice=(n+videos.length)%videos.length;indicador.textContent=`${indice+1} / ${videos.length}`;video.src=videos[indice].url;video.load();if(document.visibilityState==='visible'&&observer)video.play().catch(()=>{});}
 const fin=()=>mostrar(indice+1),prev=()=>mostrar(indice-1),next=()=>mostrar(indice+1),vis=()=>{if(document.hidden)video.pause();else if(host.getBoundingClientRect().top<innerHeight)video.play().catch(()=>{});};
 video.addEventListener('ended',fin);anterior.addEventListener('click',prev);siguiente.addEventListener('click',next);document.addEventListener('visibilitychange',vis);
 mostrar(0);
 carruselCleanup=()=>{activo=false;observer.disconnect();video.pause();video.removeAttribute('src');video.load();document.removeEventListener('visibilitychange',vis);};
}
async function iniciar(){try{if(!auth.currentUser)await signInAnonymously(auth);onSnapshot(collection(db,'menuPublicoImagenes'),snap=>{imagenes.clear();snap.forEach(d=>{if(typeof d.data().url==='string'&&d.data().url.startsWith('https://res.cloudinary.com/'))imagenes.set(d.id,d.data().url)});pintarFotos();setTimeout(pintarFotos,900);},e=>console.warn('Fotos públicas:',e.message));onSnapshot(collection(db,'menuPublicoVideos'),snap=>{videos=snap.docs.map(d=>d.data()).filter(v=>typeof v.url==='string'&&v.url.startsWith('https://res.cloudinary.com/')).sort((a,b)=>(a.orden??0)-(b.orden??0)).slice(0,3);pintarVideos()},e=>console.warn('Videos públicos:',e.message));}catch(e){console.warn('Multimedia pública no disponible:',e.message)}}
document.addEventListener('DOMContentLoaded',iniciar);
