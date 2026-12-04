(function(){
var K='cn_consent',GTM='GTM-W3PD9VX';
var T={es:['Usamos cookies propias para que la web funcione y, si aceptas, cookies de Google para medir las visitas y nuestros anuncios.','Aceptar','Rechazar','Más información'],
en:['We use our own cookies to run the site and, if you accept, Google cookies to measure visits and our ads.','Accept','Reject','More information'],
fr:['Nous utilisons nos propres cookies pour faire fonctionner le site et, si vous acceptez, des cookies Google pour mesurer les visites et nos annonces.','Accepter','Refuser','En savoir plus'],
de:['Wir nutzen eigene Cookies für den Betrieb der Website und, wenn Sie zustimmen, Google-Cookies zur Messung von Besuchen und Anzeigen.','Akzeptieren','Ablehnen','Mehr erfahren'],
nl:['We gebruiken eigen cookies om de site te laten werken en, als je akkoord gaat, Google-cookies om bezoeken en advertenties te meten.','Accepteren','Weigeren','Meer informatie'],
it:['Usiamo cookie nostri per far funzionare il sito e, se accetti, cookie di Google per misurare le visite e i nostri annunci.','Accetta','Rifiuta','Maggiori informazioni'],
ar:['نستخدم ملفات تعريف الارتباط الخاصة بنا لتشغيل الموقع، وإذا وافقت، ملفات Google لقياس الزيارات وإعلاناتنا.','قبول','رفض','مزيد من المعلومات']};
function gtm(){if(window.__cnGtm)return;window.__cnGtm=1;window.dataLayer=window.dataLayer||[];
window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=1;
s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.appendChild(s);}
function quitar(){var b=document.getElementById('cn-cookies');if(b)b.remove();}
function banner(){quitar();var l=(document.documentElement.lang||'es').slice(0,2),t=T[l]||T.es;
var b=document.createElement('div');b.id='cn-cookies';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
b.innerHTML='<p></p><div><button type="button" data-v="no"></button><button type="button" data-v="si"></button></div>';
var p=b.querySelector('p');p.textContent=t[0]+' ';var a=document.createElement('a');a.href='/cookies/';a.textContent=t[3];p.appendChild(a);
var bt=b.querySelectorAll('button');bt[0].textContent=t[2];bt[1].textContent=t[1];
b.addEventListener('click',function(e){var v=e.target.getAttribute('data-v');if(!v)return;
try{localStorage.setItem(K,v)}catch(_){}quitar();if(v==='si')gtm();});
document.body.appendChild(b);}
window.cnCookies=banner;
var v=null;try{v=localStorage.getItem(K)}catch(_){}
if(v==='si')gtm();else if(v!=='no'){if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner);}
})();
