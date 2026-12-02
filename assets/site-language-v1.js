(()=>{
 'use strict';
 const key='24aide-language',button=document.getElementById('lang')||document.getElementById('map-lang');
 if(!button)return;
 const supported=x=>x==='en'||x==='ko';
 const read=()=>{try{return sessionStorage.getItem(key)}catch{return null}};
 const save=()=>{const value=document.documentElement.lang;if(supported(value)){try{sessionStorage.setItem(key,value)}catch{}}};
 function sync(){const requested=new URLSearchParams(location.search).get('lang'),stored=read();const preferred=supported(requested)?requested:supported(stored)?stored:'en';if(document.documentElement.lang!==preferred)button.click();save();}
 button.addEventListener('click',()=>queueMicrotask(save));
 sync();addEventListener('pageshow',sync);
})();
