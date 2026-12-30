import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js';
import { getFirestore, doc, onSnapshot } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js';
const config={apiKey:'AIzaSyBfVMPxDUSK6zmzDEOR733rNliC32ehXus',authDomain:'tacosorientales2026-ef7ab.firebaseapp.com',projectId:'tacosorientales2026-ef7ab',appId:'1:341276997712:web:993c7af867386c01ddf955'};
const app=getApps().length?getApp():initializeApp(config);
const db=getFirestore(app),auth=getAuth(app);
const productos=[{id:'tacos-al-pastor',selector:'.especialidad-principal .especialidad-foto img'},{id:'carne-al-pastor-1-kilo',selector:'.especialidades-grid .especialidad-card:nth-child(3) .especialidad-foto img'}];
function aplicar(selector,url){const img=document.querySelector(selector);if(!img)return;if(!img.dataset.fotoOriginal)img.dataset.fotoOriginal=img.getAttribute('src')||'';img.src=typeof url==='string'&&url.startsWith('https://res.cloudinary.com/')?url:img.dataset.fotoOriginal;}
async function iniciar(){try{if(!auth.currentUser)await signInAnonymously(auth);for(const producto of productos){onSnapshot(doc(db,'menuPublicoImagenes',producto.id),snap=>aplicar(producto.selector,snap.exists()?snap.data().url:null),err=>console.warn('Foto destacada:',err.message));}}catch(err){console.warn('Fotografías destacadas no disponibles:',err.message)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
