(()=>{
'use strict';
const root=document.getElementById('leonMessengerRoot');
if(!root)return;
const API=window.LEON_API||'https://leon-api.zxczghf1452hcz.workers.dev';
const $=id=>document.getElementById(id);
const token=()=>sessionStorage.getItem('LEON_TOKEN');
let lastId=0,poll=null,clockTimer=null,loading=false,me=null;
const escText=v=>String(v??'');
async function request(path,method='GET',data){
 const headers={};if(token())headers.Authorization='Bearer '+token();
 const opt={method,headers};if(data!==undefined){headers['Content-Type']='application/json';opt.body=JSON.stringify(data)}
 const r=await fetch(API+path,opt);let d={};try{d=await r.json()}catch{}
 if(!r.ok)throw Error(d.error||'ارتباط با سرور ناموفق بود.');
 return d;
}
function status(t){$('lmStatus').textContent=t||''}
function localTime(value){try{return new Date(value).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch{return ''}}
function addMessage(m){
 const box=$('lmMessages');const empty=box.querySelector('.lm-empty');if(empty)empty.remove();
 const row=document.createElement('article');row.className='lm-message'+(me&&m.username===me.username?' mine':'');
 const head=document.createElement('div');head.className='lm-message-head';
 const name=document.createElement('strong');name.textContent=m.displayName||m.username||'عضو LEON';
 const time=document.createElement('time');time.textContent=localTime(m.createdAt);
 head.append(name,time);
 const body=document.createElement('div');body.className='lm-message-text';body.textContent=escText(m.text);
 row.append(head,body);box.append(row);
}
async function loadMessages(){
 if(loading)return;loading=true;
 try{
  const d=await request('/api/chat?after='+lastId);
  for(const m of (d.messages||[])){addMessage(m);lastId=Math.max(lastId,Number(m.id)||0)}
  if(d.messages&&d.messages.length)$('lmMessages').scrollTop=$('lmMessages').scrollHeight;
  if(!d.messages||!d.messages.length)status('گپ LEON آماده است.');
 }catch(e){status(e.message);if(/وارد حساب|ابتدا/.test(e.message)){closeMessenger();location.href='private.html?next=messenger'}}
 finally{loading=false}
}
async function loadLeaders(){
 try{
  const d=await request('/api/members');const users=(d.users||[]).slice().sort((a,b)=>(b.points||0)-(a.points||0)).slice(0,5);
  $('lmLeaders').replaceChildren();
  if(!users.length){$('lmLeaders').textContent='هنوز عضوی ثبت نشده است.';return}
  users.forEach((u,i)=>{const line=document.createElement('div');line.className='lm-leader';const n=document.createElement('span');n.textContent=(i+1)+'. '+(u.displayName||u.username);const p=document.createElement('b');p.textContent=(u.points||0)+' امتیاز';line.append(n,p);$('lmLeaders').append(line)});
 }catch(e){$('lmLeaders').textContent='رتبه‌بندی فعلاً در دسترس نیست.'}
}
function clock(){
 const now=new Date();
 $('lmClock').textContent=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
 $('lmDate').textContent=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(now);
}
function openMessenger(){
 root.classList.add('is-open');document.body.classList.add('leon-messenger-open');
 history.replaceState(null,'',location.pathname+location.search.replace(/[?&]messenger=1/g,'').replace(/^&/,'?') );
 $('lmText').focus();
}
function closeMessenger(){
 root.classList.remove('is-open');document.body.classList.remove('leon-messenger-open');
 if(poll){clearInterval(poll);poll=null}
 if(clockTimer){clearInterval(clockTimer);clockTimer=null}
 const clean=location.pathname+location.search.replace(/[?&]messenger=1/g,'').replace(/\?$/,'');
 history.replaceState(null,'',clean||location.pathname);
}
async function start(){
 if(!token()){location.href='private.html?next=messenger';return}
 try{
  me=await request('/api/me');
  $('lmMe').textContent=me.displayName||me.username;
  openMessenger();clock();
  if(clockTimer)clearInterval(clockTimer);
  clockTimer=setInterval(clock,1000);
  await Promise.all([loadMessages(),loadLeaders()]);
  if(poll)clearInterval(poll);
  poll=setInterval(loadMessages,5000);
 }catch(e){status(e.message);location.href='private.html?next=messenger'}
}
$('lmClose').addEventListener('click',closeMessenger);
$('lmCloseTop').addEventListener('click',closeMessenger);
$('lmSend').addEventListener('click',async()=>{
 const input=$('lmText'),text=input.value.trim();if(!text)return;
 $('lmSend').disabled=true;status('در حال ارسال پیام...');
 try{await request('/api/chat','POST',{text});input.value='';await loadMessages();status('پیام ارسال شد.')}
 catch(e){status(e.message)}
 finally{$('lmSend').disabled=false;input.focus()}
});
$('lmText').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('lmSend').click()}});
$('lmMusicToggle').addEventListener('click',async()=>{
 const audio=document.getElementById('bgMusic');if(!audio){status('پخش‌کننده موسیقی اصلی پیدا نشد.');return}
 try{if(audio.paused){await audio.play();$('lmMusicToggle').textContent='توقف موسیقی'}else{audio.pause();$('lmMusicToggle').textContent='پخش موسیقی'}}catch{status('برای پخش موسیقی، ابتدا یک‌بار با صفحه تعامل کن.')}
});
$('lmVolume').addEventListener('input',e=>{const a=document.getElementById('bgMusic');if(a)a.volume=Number(e.target.value)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('is-open'))closeMessenger()});
const launch=$('lmOpenButton');if(launch)launch.addEventListener('click',start);
if(new URLSearchParams(location.search).get('messenger')==='1')start();
})();