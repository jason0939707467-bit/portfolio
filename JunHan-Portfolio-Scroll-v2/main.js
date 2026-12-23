const pages=[...document.querySelectorAll('section')],links=[...document.querySelectorAll('nav a')],modal=document.querySelector('dialog');
const header=document.querySelector('header');
let current=0;
function syncSection(){
 const center=(innerHeight+header.offsetHeight-48)/2;
 const next=pages.findIndex(page=>page.getBoundingClientRect().bottom>center);
 current=next<0?pages.length-1:next;
 links.forEach((link,i)=>{
  link.classList.toggle('active',i===current);
  if(i===current)link.setAttribute('aria-current','location');
  else link.removeAttribute('aria-current');
 });
 document.querySelector('footer span').textContent='0'+(current+1)+'   /   04';
}
new ResizeObserver(()=>{
 document.documentElement.style.setProperty('--head',header.offsetHeight+'px');
 syncSection();
}).observe(header);
window.addEventListener('scroll',syncSection,{passive:true});
window.addEventListener('resize',syncSection);
function move(n){pages[(current+n+4)%4].scrollIntoView({block:'start'})}
document.querySelectorAll('footer button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
window.onkeydown=e=>{if(!modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)};
syncSection();
const details=document.querySelector('#details');
const pad=n=>String(n).padStart(2,'0');
let group,index;
modal.setAttribute('aria-labelledby','title');
function step(delta){
 const n=works[group][2].length;
 if(n)show((index+delta+n)%n);
}
function show(i){
 index=i;
 const [cn,en,items]=works[group];
 const [file,title,caption]=items[i]||[];
 details.innerHTML='<div class="plate"><button class="art" aria-pressed="false"><img></button></div><aside><small>'+en+'</small><h3 id="title"></h3><p></p><div class="pager"><button aria-label="上一張">←</button><small aria-live="polite"></small><button aria-label="下一張">→</button></div></aside>';
 const art=details.querySelector('.art'),img=art.firstChild;
 details.querySelector('h3').textContent=title||cn;
 details.querySelector('p').textContent=caption||'作品整理中';
 if(group===0){
  details.querySelector('aside small').textContent='六豐宴 / Packaging Design';
  const credit=document.createElement('div');
  credit.textContent='共同設計　劉詠嘉、賴俊翰';
  credit.className='credit';
  details.querySelector('.pager').before(credit);
 }

 modal.classList.remove("large");
 modal.classList.toggle('empty',!file);
 if(!file)return;
 img.src=file+'.webp';img.alt=title;
 art.classList.toggle('orange',file===105);
 art.setAttribute("aria-label",title+"，切換圖片大小");
 art.onclick=()=>{
  art.setAttribute("aria-pressed",String(modal.classList.toggle("large")));
  modal.scrollTop=0;
 };
 details.querySelector('.pager small').textContent=pad(i+1)+' / '+pad(items.length);
 details.querySelectorAll('.pager button').forEach((b,k)=>b.onclick=()=>{step(k?1:-1);details.querySelectorAll('.pager button')[k].focus({preventScroll:true})});
 modal.scrollTop=0;
}
works.forEach(([cn,en,items],i)=>{
 const row=document.createElement('button');
 row.innerHTML='<small>0'+(i+1)+'</small><span>'+cn+'</span><em>'+en+'</em>↗';
 row.onclick=()=>{group=i;show(0);modal.showModal()};
 document.querySelector('#list').append(row)
});
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);modal.querySelector('form button').focus()}
});
