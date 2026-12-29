{
const root=document.currentScript.src.replace(/site\.js.*$/,''),dir=root+'lessons/grade-5-math/spring-2027/',$=i=>document.getElementById(i);
const {units,days}=window.LESSONS,url=n=>dir+'day-'+String(n).padStart(2,'0')+'.html',cur=+document.body.dataset.day||0,page=document.body.dataset.page;
const el=(t,p,...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
const link=(href,text,small,on)=>{const a=el('a',{href},text);if(small)a.append(el('small',{},small));if(on)a.setAttribute('aria-current','page');return a};
// left menu
const side=$('side');
side.append(link(root+'index.html','Home','',page==='home'),link(dir+'index.html','Spring 2027 calendar','',page==='calendar'));
units.forEach(([name,color],i)=>{const own=days.filter(d=>d.u===i),dot=el('i');dot.style.background=color;
  const box=el('details',{open:own.some(d=>d.n===cur)},el('summary',{},dot,'Unit '+(i+1)+': '+name));
  own.forEach(d=>box.append(link(url(d.n),d.t,'Day '+d.n+', '+d.d,d.n===cur)));side.append(box)});
const here=side.querySelector('details [aria-current]');if(here)side.scrollTop=here.offsetTop-160;
const menu=$('menu'),toggle=o=>{side.classList.toggle('open',o);menu.setAttribute('aria-expanded',side.classList.contains('open'))};
menu.onclick=()=>toggle();
// search
const q=$('q'),hits=$('hits'),low=s=>s.toLowerCase();
const stem=w=>w.length>4?w.replace(/ies$/,'y').replace(/([^s])s$/,'$1').replace(/^(.{3,})ing$/,'$1'):w;
const search=()=>{const words=low(q.value).trim().split(/\s+/).filter(Boolean).map(stem);hits.replaceChildren();hits.hidden=!words.length;if(!words.length)return;
  const found=[];
  for(const d of days){let score=0,ok=true;const own=[[d.t,10],[d.w,6],[d.s+' '+d.k,6],['day '+d.n+' '+d.d,8],[units[d.u][0],3],[d.x,1]];
    for(const w of words){let s=0;for(const [text,v] of own){const t=low(text),at=/^\d+$/.test(w)?t.split(/[^\d]+/).includes(w):t.includes(w);if(at)s+=v}if(!s){ok=false;break}score+=s}
    if(ok)found.push([score,d])}
  found.sort((a,b)=>b[0]-a[0]||a[1].n-b[1].n);
  hits.append(el('p',{role:'status'},found.length?found.length+(found.length===1?' match':' matches')+(found.length>12?', showing the best 12':''):'No matches. Try one simple word, such as "volume" or "decimal."'));
  found.slice(0,12).forEach(([,d])=>hits.append(link(url(d.n),d.t,'Day '+d.n+', '+d.d+' · '+'Unit '+(d.u+1)+' '+units[d.u][0]+' · '+d.s)))};
q.addEventListener('input',search);q.addEventListener('focus',search);
$('find').addEventListener('submit',e=>{e.preventDefault();const a=hits.querySelector('a');if(a)location.href=a.href});
$('find').addEventListener('keydown',e=>{const a=[...hits.querySelectorAll('a')],i=a.indexOf(document.activeElement);
  if(e.key==='ArrowDown'&&a.length){e.preventDefault();a[Math.min(i+1,a.length-1)].focus()}
  if(e.key==='ArrowUp'&&i>=0){e.preventDefault();i?a[i-1].focus():q.focus()}
  if(e.key==='Escape'){hits.hidden=true;q.blur()}});
document.addEventListener('click',e=>{if(!$('find').contains(e.target))hits.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
}
