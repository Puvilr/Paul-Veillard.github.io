(()=>{
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
document.querySelectorAll('[data-t]').forEach((l,r)=>{[...l.dataset.t].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c===' '?'\u00a0':c;s.style.setProperty('--i',i+r*4);l.appendChild(s)})});
const bar=$('#bar');
addEventListener('scroll',()=>{const h=document.body.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'},{passive:true});

/* Transitions entre pages */
const wp=$('.wipe');
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');
 if(!a||rm||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.origin!==location.origin||!(/\.html?$/.test(a.pathname)||a.pathname.endsWith('/'))||(a.pathname===location.pathname&&a.hash))return;
 e.preventDefault();wp.classList.add('go');setTimeout(()=>{location.href=a.href},450)});
addEventListener('pageshow',e=>{if(e.persisted)wp.classList.remove('go')});

/* Réseau interactif en fond */
const c=$('#net'),g=c.getContext('2d');
let W,H,N=[],pk=[],m={x:-999,y:-999};const dpr=Math.min(devicePixelRatio||1,2);
function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
 N=Array.from({length:Math.round(Math.min(90,W*H/13000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));if(rm)f()}
function f(){g.clearRect(0,0,W,H);
 for(const p of N){if(!rm){p.x+=p.vx;p.y+=p.vy}if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
 for(let i=0;i<N.length;i++){const a=N[i];
  for(let j=i+1;j<N.length;j++){const b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<135){g.strokeStyle=`rgba(159,182,238,${.3*(1-d/135)})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
    if(!rm&&d<115&&Math.random()<.0006)pk.push({a,b,t:0})}}
  const dm=Math.hypot(a.x-m.x,a.y-m.y),n=dm<170;
  if(n){g.strokeStyle=`rgba(255,226,138,${.8*(1-dm/170)})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(m.x,m.y);g.stroke()}
  g.fillStyle=n?'#ffe28a':'#9fb6ee';g.beginPath();g.arc(a.x,a.y,n?2.8:1.8,0,7);g.fill()}
 pk=pk.filter(p=>p.t<1);g.shadowColor='#ffe28a';g.shadowBlur=16;
 for(const p of pk){p.t+=.025;g.fillStyle='#ffe28a';g.beginPath();g.arc(p.a.x+(p.b.x-p.a.x)*p.t,p.a.y+(p.b.y-p.a.y)*p.t,3.2,0,7);g.fill()}
 g.shadowBlur=0;if(!rm)requestAnimationFrame(f)}
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
document.addEventListener('pointerleave',()=>{m.x=m.y=-999});
addEventListener('click',e=>{let n=null,bd=1e9;for(const p of N){const d=Math.hypot(p.x-e.clientX,p.y-e.clientY);if(d<bd){bd=d;n=p}}
 if(n)for(const p of N)if(p!==n&&Math.hypot(p.x-n.x,p.y-n.y)<135)pk.push({a:n,b:p,t:0})});
addEventListener('resize',rs);rs();if(!rm)f();

/* Carte interactive (pages Parcours et Projets) */
const FIG=`<svg class="fig" viewBox="0 0 360 150" role="img" aria-label="Schéma : les disques des PC et le dossier partagé OpenMediaVault sont sauvegardés par Veeam"><g fill="none" stroke="#0a1c4a" stroke-width="1.6"><path d="M120 30L240 66"/><path d="M120 115L240 84"/><path d="M65 50V95" stroke-dasharray="4 4"/></g><g fill="#f3f6ff" stroke="#0a1c4a" stroke-width="2"><rect x="10" y="10" width="110" height="40" rx="6"/><rect x="10" y="95" width="110" height="40" rx="6"/><rect x="240" y="52" width="110" height="46" rx="6" fill="#ffe28a"/></g><g fill="#0a1c4a" font-size="12" font-weight="600" text-anchor="middle"><text x="65" y="26">PC du réseau</text><text x="65" y="111">OpenMediaVault</text><text x="295" y="72">Veeam</text></g><g fill="#33508f" font-size="10" text-anchor="middle"><text x="65" y="42">disques</text><text x="65" y="127">dossier partagé</text><text x="295" y="87">sauvegardes</text><text x="72" y="76" text-anchor="start">partage</text></g><circle r="3.5" fill="#0a1c4a"><animateMotion dur="2s" repeatCount="indefinite" path="M120 30L240 66"/></circle><circle r="3.5" fill="#0a1c4a"><animateMotion dur="2s" begin="1s" repeatCount="indefinite" path="M120 115L240 84"/></circle></svg>`;
const D={
solvay:{n:'Solvay',k:'Service informatique, depuis : à compléter',i:'Support IT de l’entreprise, sur deux sites aux besoins très différents.',
 l:['Traitement des demandes des utilisateurs, gérées par tickets','Préparation et configuration des PC et des téléphones des nouveaux arrivants','Récupération du matériel des personnes qui quittent l’entreprise','De nombreuses autres interventions'],
 todo:'Outils utilisés : à compléter',sites:1},
ordinatop:{n:'Ordinatop',k:'Alternant à Genay, septembre 2025 à avril 2026',i:'Boutique informatique axée sur la polyvalence technique et l’autonomie.',
 l:['Diagnostic approfondi de pannes et réparation de composants','Optimisation système et logiciel','Gestion des plannings d’intervention et secrétariat technique','Accueil des clients, conseils et explications simples']},
ldlc:{n:'LDLC',k:'Stagiaire à Lyon, novembre 2022',i:'Le stage qui a confirmé mon projet dans l’informatique.',
 l:['Découverte du fonctionnement d’une entreprise informatique','Diagnostic de pannes courantes, tests de réparation, gestion de composants','Intégration dans une équipe de techniciens']},
formation:{n:'Formation',k:'BTS SIO SISR, 2025 à 2027',i:'AFIP Formations, Villeurbanne. Avant : Bac STI2D option SIN au lycée Val de Saône à Trévoux (2021 à 2024, mention assez bien).',
 l:['TP Cisco « Securing Network Devices » : sécurisation de base d’un routeur et d’un switch']},
reseau:{n:'Projet réseau',k:'Projet de BTS, groupe de 4, en cours',i:'Mise en place d’une infrastructure réseau complète. Ma part : les sauvegardes avec Veeam (disques des PC et dossier partagé OpenMediaVault) et la téléphonie avec 3CX.',
 t:['Veeam','OpenMediaVault','3CX','Debian','Virtualisation'],todo:'Preuves à ajouter : captures d’écran et schéma réseau'},
veeam:{n:'Veeam',k:'Sauvegardes, ma partie du projet réseau',i:'Veeam sauvegarde les disques des PC du réseau, ainsi que le dossier partagé du projet.',fig:FIG,l:['Sauvegarde des disques des PC du réseau','Création d’un dossier partagé avec OpenMediaVault','Sauvegarde de ce dossier partagé, lui aussi, par Veeam'],t:['Veeam','OpenMediaVault','Sauvegarde'],todo:'Preuves à ajouter : captures des jobs de sauvegarde'},
cx:{n:'3CX',k:'Téléphonie, ma partie du projet réseau',i:'Je mets en place le serveur VoIP du projet.',l:['Installation de 3CX dans une machine virtuelle Debian'],t:['3CX','Debian','VoIP'],todo:'À compléter : configuration des postes, extensions, tests d’appel'},
web:{n:'Page web',k:'Exercice de développement web, Avatar 3',i:'Page web créée dans le cadre du BTS.',t:['HTML','CSS','JavaScript']}};
const SETS={parcours:['solvay','ordinatop','ldlc','formation'],projets:['reseau','veeam','cx','web']};
const hub=$('#hub'),sh=$('#sheet'),ks=SETS[document.body.dataset.set]||[];
if(hub&&ks.length){
 const P=ks.map((k,i)=>{const a=(-90+i*360/ks.length)*Math.PI/180;return[50+39*Math.cos(a),50+39*Math.sin(a)]});
 hub.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+ks.map((k,i)=>`<line data-k="${k}" x1="50" y1="50" x2="${P[i][0]}" y2="${P[i][1]}"/>`).join('')+'</svg><div class="core">Paul</div>'+
  ks.map((k,i)=>`<button class="nd" type="button" data-k="${k}" aria-pressed="false" style="--x:${P[i][0]}%;--y:${P[i][1]}%">${D[k].n}</button>`).join('');
 const S=['Lyon, Silex² : environnement de bureaux.','Collonges-au-Mont-d’Or : environnement d’usine.'];
 const pkt=k=>{if(rm)return;const sv=hub.querySelector('svg');sv.querySelectorAll('circle').forEach(c=>c.remove());const ln=sv.querySelector(`line[data-k="${k}"]`);sv.insertAdjacentHTML('beforeend',`<circle r="1.4" fill="#ffe28a"><animateMotion dur="1.3s" repeatCount="indefinite" path="M50 50L${ln.getAttribute('x2')} ${ln.getAttribute('y2')}"/></circle>`)};
 const show=(k,first)=>{const d=D[k];
  hub.querySelectorAll('[data-k]').forEach(e=>{const on=e.dataset.k===k;e.tagName==='BUTTON'?e.setAttribute('aria-pressed',on):e.classList.toggle('on',on)});
  pkt(k);sh.innerHTML=`<h3>${d.n}</h3><p class="k">${d.k}</p><p>${d.i}</p>${d.fig||''}`+
  (d.sites?`<div class="seg" role="group" aria-label="Site"><button type="button" aria-pressed="true" data-s="0">Silex² (bureaux)</button><button type="button" aria-pressed="false" data-s="1">Collonges (usine)</button></div><p id="st">${S[0]}</p><div class="todo">À compléter : mes interventions et les besoins typiques de ce site.</div><br>`:'')+
  (d.l?'<ul>'+d.l.map(x=>`<li>${x}</li>`).join('')+'</ul>':'')+
  (d.t?'<ul class="tags">'+d.t.map(x=>`<li>${x}</li>`).join('')+'</ul>':'')+
  (d.todo?`<div class="todo">${d.todo}</div>`:'');
  sh.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sh.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#st').textContent=S[b.dataset.s]});
  if(!first){sh.classList.remove('in');void sh.offsetWidth;sh.classList.add('in')}};
 hub.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)show(b.dataset.k)});
 show(ks[0],1)}

/* Effets : décodage du texte, curseur, parallaxe */
const GL='abcdefghijklmnopqrstuvwxyz0123456789#%&*';
function scr(el){const t=el.dataset.o||(el.dataset.o=el.textContent);let i=0;clearInterval(el._i);el._i=setInterval(()=>{el.textContent=[...t].map((ch,j)=>j<i||ch===' '?ch:GL[Math.random()*GL.length|0]).join('');if(++i>t.length){clearInterval(el._i);el.textContent=t}},35)}
if(!rm)document.querySelectorAll('.gn,.nl a').forEach(e=>e.addEventListener('mouseenter',()=>scr(e)));
addEventListener('pointermove',e=>{const r=document.documentElement.style;r.setProperty('--px',(e.clientX/innerWidth-.5)*2);r.setProperty('--py',(e.clientY/innerHeight-.5)*2)});
if(matchMedia('(pointer:fine)').matches&&!rm){const cu=document.createElement('div');cu.className='cu';document.body.appendChild(cu);
 addEventListener('pointermove',e=>{cu.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
 document.addEventListener('pointerover',e=>cu.classList.toggle('big',!!e.target.closest('a,button')))}
if(sh)sh.addEventListener('pointermove',e=>{const r=sh.getBoundingClientRect();sh.style.setProperty('--gx',(e.clientX-r.left)+'px');sh.style.setProperty('--gy',(e.clientY-r.top)+'px')});

/* Copier l'e-mail */
const mb=$('#mail');
if(mb){const mt=mb.textContent;mb.onclick=async()=>{try{await navigator.clipboard.writeText(mt);mb.textContent='Adresse copiée'}catch(e){mb.textContent='Copie impossible : sélectionnez l’adresse'}setTimeout(()=>mb.textContent=mt,1800)}}
})();
