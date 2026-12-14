(()=> {
 const time=document.getElementById('leonIranTime'),date=document.getElementById('leonIranDate');
 const tick=()=>{const now=new Date();if(time)time.textContent=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(now);if(date)date.textContent=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'Asia/Tehran',weekday:'short',day:'numeric',month:'short'}).format(now)};
 tick();setInterval(tick,1000);
 const exit=document.getElementById('leonExitFullscreen');let fallback=false;
 const show=()=>document.documentElement.classList.add('leon-fullscreen-active');
 const hide=()=>{document.documentElement.classList.remove('leon-fullscreen-active');document.body.classList.remove('leon-immersive');fallback=false};
 const enter=()=>{show();const el=document.documentElement;if(el.requestFullscreen){try{const p=el.requestFullscreen();if(p&&p.catch)p.catch(()=>{document.body.classList.add('leon-immersive');fallback=true})}catch(_){document.body.classList.add('leon-immersive');fallback=true}}else{document.body.classList.add('leon-immersive');fallback=true}};
 const first=()=>{document.removeEventListener('click',first,true);enter()};
 document.addEventListener('click',first,true);
 if(exit)exit.addEventListener('click',async()=>{try{if(document.fullscreenElement&&document.exitFullscreen)await document.exitFullscreen()}catch(_){}hide()});
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&!fallback)hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fallback)hide()});
})();
