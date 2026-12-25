/* Pranesh Kumar A - portfolio scripts.
   Content lists you can edit: W (video projects), G (design gallery), S (services).
   Project images: set img:'assets/images/your-file.jpg' inside the G list. */
// Black backdrop filter for the Musafir video (#blk is defined inside index.html). Added here so it resolves against the page, not this file.
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'video{filter:url(#blk)}'}));
const $=(s,r=document)=>[...r.querySelectorAll(s)],q=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap;
if(rm)document.documentElement.classList.add('rm');
const VS=document.querySelector('#hv source').src;
// ---- WORK DATA (video / motion) ----
const W=[
{t:'The Tiny Traveller',s:'AI Video Series',c:'AI Reels / Video Editing',y:'2026',d:'A 30-day AI series. One tiny traveller, Musafir, trapped inside miniature worlds hidden in everyday objects. Trailer live on Instagram, new episode every day.',tl:'Google Flow · Veo · Premiere Pro · After Effects · DaVinci Resolve',l:'https://www.instagram.com/reel/DhSJpCupGp9/',v:1,h:218},
{t:'Surya Tattoo',s:'Reel Edit',c:'Video Editing / Motion Graphics',y:'2026',d:'From design to skin. A fast, beat-cut studio reel showing the tattoo process and final reveals, with tracked titles and animated outlines.',tl:'Premiere Pro · After Effects',h:355},
{t:'Misty Hills',s:'Text Behind Subject',c:'Motion Graphics',y:'2026',d:'Travel reel with big typography behind the subject using rotoscoping, animated route line and cinematic colour.',tl:'After Effects · Premiere Pro',h:195}];
// ---- GRAPHIC DESIGN DATA: replace each img:'' with an image path, e.g. img:'assets/images/logo-design.jpg' (put the image file inside the images folder), or with a Behance image URL ----
const G=[
{t:'Logo Design Collection',c:'Logo & Branding',d:'Clean, memorable logo concepts for small businesses and personal brands.',tl:'Illustrator · Photoshop',h:215,img:''}, // ← REPLACE img with Behance image URL
{t:'DTF T-Shirt Print Collection',c:'T-Shirt & Print',d:'Bold, print-ready DTF designs with correct sizing, transparent backgrounds and production-ready files.',tl:'Photoshop · Illustrator',h:5,img:''}, // ← REPLACE
{t:'Sublimation Design Collection',c:'T-Shirt & Print',d:'Vibrant all-over sublimation artwork prepared for accurate colour output on fabric.',tl:'Photoshop · Illustrator',h:262,img:''}, // ← REPLACE
{t:'T-Shirt Graphic Designs',c:'T-Shirt & Print',d:'Trendy graphic tees for print-on-demand and local printing businesses.',tl:'Photoshop · Illustrator',h:200,img:''}, // ← REPLACE
{t:'Product Label Design',c:'Logo & Branding',d:'Shelf-ready label design with clear hierarchy, readable type and print-safe layout.',tl:'Illustrator · Photoshop',h:42,img:''}, // ← REPLACE
{t:'Baby Shower Album Design',c:'Album & Photo',d:'Soft, story-led photo album layout designed page by page for print.',tl:'Photoshop',h:330,img:''}, // ← REPLACE
{t:'E-commerce Product Creatives',c:'Posters & Social Media',d:'Product posting creatives for websites and social media that make products look premium and clickable.',tl:'Photoshop',h:225,img:''}, // ← REPLACE
{t:'Photo Manipulation Creative',c:'Album & Photo',d:'Creative photo manipulation combining multiple images into one surreal, eye-catching visual.',tl:'Photoshop',h:280,img:''}, // ← REPLACE
{t:'Sole Fitness — Gym Banner',c:'Posters & Social Media',d:'High-energy fitness banner with bold type and strong contrast.',tl:'Photoshop · Illustrator',h:12,img:''}, // ← REPLACE
{t:'Mi Media — Poster Design',c:'Posters & Social Media',d:'Promotional poster with clear offer hierarchy and brand-matched colours.',tl:'Photoshop',h:205,img:''}, // ← REPLACE
{t:'Naati Grains — Poster Design',c:'Posters & Social Media',d:'Warm, traditional poster design for a grains brand, balancing culture and clarity.',tl:'Photoshop · Illustrator',h:38,img:''}]; // ← REPLACE
const S=[['Logo & Brand Design','Logo concepts and identity work that small businesses and personal brands can use everywhere.',215],['T-Shirt & Print Design','DTF and sublimation artwork, print-ready, with correct sizing and production files.',5],['Posters & Social Media Creatives','Clear hierarchy, strong type and brand-matched colour for posters, banners and product creatives.',200],['Photo Retouching & Colour Correction','Skin that looks like skin. Headshots, weddings and brand photos finished with care.',330],['Video Editing','Beat-cut reels and event films with clean pacing, sound and colour.',225],['AI Reels','AI-generated video series and reels, directed, edited and finished to stop the scroll.',262],['Motion Graphics','Tracked titles, animated outlines and text behind subject for reels and promos.',195]];
const art=(h,n,img)=>`<div class="art" data-n="${n}" style="--h:${h}${img?`;background-image:url(${img})`:''}"></div>`;
q('#wl').innerHTML=W.map((p,i)=>`<li class="row gs"><button class="rb" aria-expanded="false" aria-controls="cp${i}"><span class="mono rn">0${i+1}</span><span class="rt">${p.t}</span><span class="mono rm2">${p.s}<br>${p.c} · ${p.y}</span></button><div class="cp" id="cp${i}" inert><div class="cpi"><div class="cb"><div><p>${p.d}</p><p class="mono gold">${p.tl}</p>${p.l?`<a class="btn mono" href="${p.l}" target="_blank" rel="noopener">View on Instagram ↗</a>`:''}</div><div class="pvw">${art(p.h,i+1)}</div></div></div></div></li>`).join('');
$('.pvw').forEach((e,i)=>{if(W[i].v){const v=document.createElement('video');v.src=VS;v.muted=v.loop=v.playsInline=true;e.querySelector('.art').appendChild(v)}});
const cats=['All',...new Set(G.map(g=>g.c))];
q('#fl').innerHTML=cats.map((c,i)=>`<button aria-pressed="${!i}" data-c="${c}">${c}</button>`).join('');
q('#gg').innerHTML=G.map((p,i)=>`<article class="gi s${i%4}" data-c="${p.c}">${art(p.h,i+1,p.img)}<h3>${p.t}</h3><p>${p.d}</p><span class="mono">${p.c} · ${p.tl}</span></article>`).join('');
q('#sr').innerHTML=S.map((s,i)=>`<div class="sv gs" data-i="${i}"><span>0${i+1}</span>${s[0]}</div>`).join('');
// ---- split text, hero headline ----
function sp(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';w.innerHTML='<i>'+t+'</i>';f.append(w)});c.replaceWith(f)}else if(c.nodeType===1)sp(c)})}
$('[data-sp]').forEach(sp);
const big=q('#big');big.innerHTML=big.textContent.split('').map(c=>'<span class="bc">'+c+'</span>').join('');
const oi=['ps','ai','pr','ae','dv','cl','gem','gpt'].map(id=>{const d=document.createElement('div');d.className='oi';d.innerHTML='<svg viewBox="0 0 100 100"><use href="#ic-'+id+'"/></svg>';q('#orb').appendChild(d);return d});
// ---- before/after ----
const bas=$('#bas')[0],rg=$('#rg')[0];rg.oninput=()=>bas.style.setProperty('--p',rg.value+'%');
// ---- videos play only when visible ----
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(rm){v.pause();return}e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.1});$('video').forEach(v=>vio.observe(v));
// ---- work: expand rows, filters, hover preview ----
$('.rb').forEach(b=>b.onclick=()=>{const li=b.parentNode,o=!li.classList.contains('open');$('.row.open').forEach(r=>{r.classList.remove('open');r.querySelector('.rb').setAttribute('aria-expanded','false');r.querySelector('.cp').inert=true});if(o){li.classList.add('open');b.setAttribute('aria-expanded','true');li.querySelector('.cp').inert=false}setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),750)});
$('#fl button').forEach(b=>b.onclick=()=>{$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.c;$('.gi').forEach(g=>{const show=c==='All'||g.dataset.c===c;if(rm){g.style.display=show?'':'none';return}if(show){g.style.display='';gsap.fromTo(g,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'power3.out'})}else gsap.to(g,{opacity:0,duration:.3,onComplete:()=>g.style.display='none'})});setTimeout(()=>ScrollTrigger.refresh(),800)});
function setS(i){$('#sn')[0].textContent='0'+(i+1);$('#stt')[0].textContent=S[i][0];$('#sd')[0].textContent=S[i][1];const a=$('#sa')[0];a.style.setProperty('--h',S[i][2]);a.dataset.n=i+1;$('.sv').forEach((e,k)=>e.classList.toggle('on',k===i||rm))}
setS(0);
if(rm){$('.sv').forEach(e=>e.classList.add('on'));$('video').forEach(v=>{v.removeAttribute('autoplay');v.pause()});q('#pre').remove();oi.forEach((d,i)=>{const a=i/oi.length*6.283;d.style.transform='translate('+Math.cos(a)*200+'px,'+Math.sin(a)*60+'px)'})}
else{
gsap.registerPlugin(ScrollTrigger);
(function(){
var t0=0,rx,ry;function dim(){rx=Math.min(innerWidth*.4,520);ry=Math.min(innerHeight*.17,150)}dim();addEventListener('resize',dim);
gsap.ticker.add(function(t){oi.forEach(function(d,i){var a=i/oi.length*6.283+t*.35,z=Math.sin(a);gsap.set(d,{x:Math.cos(a)*rx,y:z*ry-40,scale:.72+.28*(z+1)/2,opacity:.55+.45*(z+1)/2,zIndex:z>0?5:1})})});
for(var k=0;k<26;k++){var p=document.createElement('i');p.className='part';p.style.left=Math.random()*100+'%';p.style.top=Math.random()*100+'%';document.getElementById('hero').appendChild(p);gsap.to(p,{y:'random(-80,80)',x:'random(-40,40)',opacity:'random(.1,.7)',duration:'random(3,6)',repeat:-1,yoyo:true,ease:'sine.inOut'})}
var o={v:0},pn=document.getElementById('pn');
gsap.set('.bc',{yPercent:120,opacity:0});gsap.set('#pose',{y:140,opacity:0,scale:.92});gsap.set('.disc',{scale:0});gsap.set('.ringt,#orb,.hl,.hr,.mc',{opacity:0});
gsap.to(o,{v:100,duration:1.1,ease:'power2.inOut',onUpdate:function(){pn.textContent=Math.round(o.v)},onComplete:function(){
gsap.to(q('#pre'),{yPercent:-100,duration:.9,ease:'power4.inOut',onComplete:function(){q('#pre').remove()}});
gsap.to('.disc',{scale:1,duration:1.4,ease:'elastic.out(1,.6)',delay:.5});
gsap.to('.bc',{yPercent:0,opacity:1,duration:1,stagger:.06,ease:'power4.out',delay:.6});
gsap.to('#pose',{y:0,opacity:1,scale:1,duration:1.3,ease:'power3.out',delay:.8});
gsap.to('.ringt,#orb,.hl,.hr,.mc',{opacity:1,duration:1,stagger:.1,delay:1.3})}});
var tl=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'+=110%',scrub:.6,pin:true}});
tl.to('#pose',{y:-70,scale:.9,transformOrigin:'50% 100%',ease:'none'},0).to('#big',{scale:1.25,opacity:.2,ease:'none'},0).to('.disc',{scale:1.5,opacity:.3,ease:'none'},0).to('.ringt',{scale:1.4,opacity:0,ease:'none'},0).to('#orb',{scale:1.5,opacity:0,ease:'none'},0).to('.hl,.hr,.mc',{opacity:0},0);
var hero=document.getElementById('hero'),sx=gsap.quickTo('#pose','x',{duration:.9}),bx=gsap.quickTo('#big','x',{duration:1.2});
addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5;hero.style.setProperty('--sx',e.clientX+'px');hero.style.setProperty('--sy',e.clientY+'px');if(e.pointerType==='mouse'){sx(x*24);bx(x*-40)}});
})();
$('.tools').forEach(g=>gsap.from(g.children,{y:90,opacity:0,rotate:8,scale:.8,duration:.9,stagger:.09,ease:'back.out(1.6)',scrollTrigger:{trigger:g,start:'top 88%',once:true}}));
$('.sk span').forEach(e=>gsap.from(e,{y:40,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 94%',once:true}}));
$('.tool').forEach(c=>c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')}));
const CH=$('main>section[data-ch]'),ci=$('#ci')[0];
CH.forEach((s,i)=>{ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',onToggle:t=>{if(t.isActive)ci.textContent='0'+(i+1)+' / 08 — '+s.dataset.ch}});const w=s.dataset.bw;if(w){const b=document.createElement('div');b.className='bw';b.setAttribute('aria-hidden','true');b.textContent=w;s.prepend(b);gsap.fromTo(b,{xPercent:8},{xPercent:-45,ease:'none',scrollTrigger:{trigger:s,scrub:true,start:'top bottom',end:'bottom top'}})}});
const ph=$('#ph')[0],pf=$('#ph .f')[0],pd=$('#ph .d')[0];
function mk(){$('#ph .k').forEach(k=>k.remove());const H=document.documentElement.scrollHeight-innerHeight;CH.forEach(s=>{const k=document.createElement('i');k.className='k';k.style.top=Math.min(100,s.offsetTop/H*100)+'%';ph.append(k)})}
ScrollTrigger.addEventListener('refresh',mk);mk();
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{pf.style.transform='scaleY('+s.progress+')';pd.style.top=s.progress*100+'%'}});
// hero intro + scroll
$('[data-sp]').forEach(h=>gsap.from(h.querySelectorAll('.w>i'),{yPercent:115,opacity:0,duration:1,stagger:.06,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%',once:true}}));
$('.st [data-n]').forEach(e=>{const n=+e.dataset.n,o={v:1};gsap.to(o,{v:n,duration:1.6,ease:'power2.out',onUpdate:()=>e.textContent=Math.round(o.v),scrollTrigger:{trigger:e,start:'top 92%',once:true}})});
$('.gs:not(.sv)').forEach(e=>ScrollTrigger.create({trigger:e,start:'top 68%',end:'bottom 38%',toggleClass:{targets:e,className:'on'}}));
$('.sv').forEach((e,i)=>ScrollTrigger.create({trigger:e,start:'top 58%',end:'bottom 42%',onToggle:t=>{if(t.isActive){setS(i);gsap.fromTo('#stt,#sd,#sa',{opacity:0,y:14},{opacity:1,y:0,duration:.6,stagger:.05,ease:'power3.out'})}}}));
$('.gi,.st>div,.cd>*,.cta a').forEach(e=>gsap.from(e,{opacity:0,y:40,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%',once:true}}));
gsap.from('.ba',{opacity:0,y:50,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.ba',start:'top 85%',once:true}});
gsap.from('.fb',{yPercent:40,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'.fw',start:'top 100%',once:true}});
$('.tool').forEach(t=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;t.addEventListener('pointermove',e=>{const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;gsap.to(t,{rotationY:(x-.5)*18,rotationX:-(y-.5)*18,duration:.4})});t.addEventListener('pointerleave',()=>gsap.to(t,{rotationX:0,rotationY:0,duration:.6}))});
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
const pv=$('#pv')[0],a=$('#pva')[0],pvv=document.createElement('video');pvv.src=VS;pvv.muted=pvv.loop=pvv.playsInline=true;a.append(pvv);pvv.style.display='none';
let activeRow=null;
function movePreview(e){
if(!activeRow||e.pointerType!=='mouse')return;
const width=Math.max(120,Math.min(260,innerWidth*.24,(innerHeight-32)*.8,innerWidth-32)),height=width*1.25;
const left=e.clientX+28+width<=innerWidth-16?e.clientX+28:e.clientX-width-28;
pv.style.width=width+'px';pv.style.left=Math.max(16,Math.min(left,innerWidth-width-16))+'px';pv.style.top=Math.max(16,Math.min(e.clientY-height/2,innerHeight-height-16))+'px';
}
$('.row').forEach((r,i)=>{
r.addEventListener('pointerenter',e=>{
if(e.pointerType!=='mouse')return;
activeRow=r;a.style.setProperty('--h',W[i].h);a.dataset.n=i+1;pvv.style.display=W[i].v?'block':'none';
if(W[i].v)pvv.play().catch(()=>{});
movePreview(e);gsap.killTweensOf(pv);gsap.to(pv,{opacity:1,duration:.2,ease:'power2.out'});
});
r.addEventListener('pointermove',movePreview);
r.addEventListener('pointerleave',()=>{
if(activeRow!==r)return;
activeRow=null;pvv.pause();pvv.style.display='none';gsap.killTweensOf(pv);gsap.to(pv,{opacity:0,duration:.15,ease:'power2.out'});
});
});
}
}
