/* Pranesh Kumar A - portfolio scripts. */
// Black backdrop filter for the Musafir video (#blk is defined inside index.html). Added here so it resolves against the page, not this file.
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'video{filter:url(#blk)}'}));
const $=(s,r=document)=>[...r.querySelectorAll(s)],q=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap;
if(rm)document.documentElement.classList.add('rm');
const desktopHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
q('#wl').innerHTML=portfolioData.bestWork.map(p=>`<article class="project-card work-card"><div class="project-media" style="aspect-ratio:${p.coverAspect}"><a href="${p.link}" target="_blank" rel="noopener" aria-label="View ${p.title} on Behance"><img src="${p.image}" alt="${p.title}" loading="lazy" style="object-position:${p.imagePosition||'center'}"></a><video class="project-video" muted loop playsinline preload="metadata" poster="${p.poster||p.image}" aria-label="${p.title}" data-video-path="${p.video}"><source src="${p.video}" type="video/mp4"></video></div><a class="project-info" href="${p.link}" target="_blank" rel="noopener"><h3>${p.title}</h3><span class="mono">${p.category}</span></a></article>`).join('');
$('.work-card .project-video').forEach(v=>{
const reportVideoFailure=()=>{if(v.dataset.failureReported)return;v.dataset.failureReported='true';stopPreview(v);v.hidden=true;console.warn(`Video preview unavailable: ${v.dataset.videoPath}. The poster image is shown instead.`)};
v.addEventListener('error',reportVideoFailure,{once:true});
v.querySelector('source').addEventListener('error',reportVideoFailure,{once:true});
v.pause();v.currentTime=0;
});
const cats=['All',...new Set(portfolioData.graphicDesign.map(g=>g.category))];
q('#fl').innerHTML=cats.map((c,i)=>`<button aria-pressed="${!i}" data-c="${c}">${c}</button>`).join('');
q('#gg').innerHTML=portfolioData.graphicDesign.map((p,i)=>`<article class="project-card gi s${i%4}" data-c="${p.category}"><a href="${p.link}" target="_blank" rel="noopener"><div class="project-media" style="aspect-ratio:${p.coverAspect}"><img src="${p.image}" alt="${p.title}" loading="lazy" style="object-position:${p.imagePosition||'center'}"></div><div class="project-info"><h3>${p.title}</h3><span class="mono">${p.category}</span></div></a></article>`).join('');
const toolkitInitial=t=>t.name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
q('#tools-design').innerHTML=portfolioData.toolkit.slice(0,5).map(t=>`<div class="tool"><div class="tool-icon"><img src="${t.icon}" alt="${t.name}" loading="lazy"><span class="tool-fallback">${toolkitInitial(t)}</span></div><h3>${t.name}</h3><p>${t.subtitle}</p></div>`).join('');
q('#tools-ai').innerHTML=portfolioData.toolkit.slice(5).map(t=>`<div class="tool"><div class="tool-icon"><img src="${t.icon}" alt="${t.name}" loading="lazy"><span class="tool-fallback">${toolkitInitial(t)}</span></div><h3>${t.name}</h3><p>${t.subtitle}</p></div>`).join('');
$('.tool-icon img').forEach(img=>img.addEventListener('error',()=>img.remove(),{once:true}));
q('#sr').innerHTML=portfolioData.services.map(s=>`<div class="sv gs" data-i="${Number(s.number)-1}"><span class="sv-number">${s.number}</span><span class="sv-title">${s.title}</span></div>`).join('');
const contactList=q('#contact-list');
contactList.innerHTML=portfolioData.contact.map((c,i)=>{
const tag=c.link?'a':'div',href=c.link?` href="${c.link}" target="_blank" rel="noopener"`:'';
const externalArrow=c.link?'<span class="contact-arrow" aria-hidden="true">↗</span>':'';
const badge=c.label==='AI Series'?'<span class="contact-badge" aria-hidden="true"></span>':'';
const iconFallback=c.label==='Location'?'<svg class="contact-pin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>':c.label.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
return `<${tag} class="contact-card" data-contact-index="${i}"${href}><span class="contact-icon">${badge}<span class="contact-icon-fallback" aria-hidden="true">${iconFallback}</span><img src="${c.icon}" alt="" aria-hidden="true" loading="lazy"></span><span class="contact-copy"><span class="mono contact-label">${c.label}</span><span class="contact-value">${c.value}</span></span>${externalArrow}</${tag}>`;
}).join('');
$('.contact-icon img').forEach(img=>{
img.addEventListener('load',()=>img.closest('.contact-icon').classList.add('has-icon'),{once:true});
img.addEventListener('error',()=>img.remove(),{once:true});
});
if('IntersectionObserver'in window){
const contactObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
if(entry.isIntersecting){entry.target.classList.add('is-visible');contactObserver.unobserve(entry.target)}
}),{threshold:.16});
$('.contact-card').forEach((card,i)=>{card.style.setProperty('--contact-delay',`${i*70}ms`);if(rm)card.classList.add('is-visible');else contactObserver.observe(card)});
}else $('.contact-card').forEach(card=>card.classList.add('is-visible'));
const contactSection=q('#contact');
if(desktopHover&&!rm){
contactSection.addEventListener('pointermove',e=>{
const bounds=contactSection.getBoundingClientRect();
contactSection.style.setProperty('--contact-glow-x',`${e.clientX-bounds.left}px`);
contactSection.style.setProperty('--contact-glow-y',`${e.clientY-bounds.top}px`);
});
contactSection.addEventListener('pointerleave',()=>contactSection.style.setProperty('--contact-glow-opacity','0'));
contactSection.addEventListener('pointerenter',()=>contactSection.style.setProperty('--contact-glow-opacity','.45'));
$('.contact-card').forEach(card=>{
card.addEventListener('pointermove',e=>{
const bounds=card.getBoundingClientRect(),x=(e.clientX-bounds.left)/bounds.width-.5,y=(e.clientY-bounds.top)/bounds.height-.5;
card.style.setProperty('--contact-tilt-x',`${-y*1.5}deg`);
card.style.setProperty('--contact-tilt-y',`${x*1.5}deg`);
});
card.addEventListener('pointerleave',()=>{card.style.setProperty('--contact-tilt-x','0deg');card.style.setProperty('--contact-tilt-y','0deg')});
});
}
// ---- split text, hero headline ----
function sp(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';w.innerHTML='<i>'+t+'</i>';f.append(w)});c.replaceWith(f)}else if(c.nodeType===1)sp(c)})}
$('[data-sp]').forEach(sp);
const big=q('#big');big.innerHTML=big.textContent.split('').map(c=>'<span class="bc">'+c+'</span>').join('');
const oi=['ps','ai','pr','ae','dv','cl','gem','gpt'].map(id=>{const d=document.createElement('div');d.className='oi';d.innerHTML='<svg viewBox="0 0 100 100"><use href="#ic-'+id+'"/></svg>';q('#orb').appendChild(d);return d});
// ---- before/after ----
const bas=$('#bas')[0],rg=$('#rg')[0];rg.oninput=()=>bas.style.setProperty('--p',rg.value+'%');
// ---- videos play only when visible ----
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(rm||v.classList.contains('project-video')){if(rm)v.pause();return}e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.1});$('video').forEach(v=>vio.observe(v));
let activePreview=null;
function stopPreview(v){if(!v)return;if(activePreview===v)activePreview=null;v.pause();v.closest('.work-card')?.classList.remove('is-previewing');try{v.currentTime=0}catch(e){}}
$('.work-card').forEach(card=>{
const v=card.querySelector('.project-video');
if(!v)return;
if(desktopHover&&!rm){
card.addEventListener('mouseenter',()=>{if(v.hidden||v.dataset.failureReported)return;if(activePreview&&activePreview!==v)stopPreview(activePreview);activePreview=v;card.classList.add('is-previewing');v.play().catch(e=>{stopPreview(v);if(!v.dataset.failureReported&&e.name!=='AbortError')console.warn(`Video preview could not play: ${v.dataset.videoPath}`,e)})});
card.addEventListener('mouseleave',()=>{stopPreview(v);if(activePreview===v)activePreview=null});
}
});
if(!desktopHover&&!rm){
const mobilePreview=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
const v=entry.target.querySelector('.project-video');
if(!v||v.hidden||v.dataset.failureReported)return;
if(entry.isIntersecting){if(activePreview&&activePreview!==v)stopPreview(activePreview);activePreview=v;entry.target.classList.add('is-previewing');v.play().catch(e=>{stopPreview(v);if(!v.dataset.failureReported&&e.name!=='AbortError')console.warn(`Video preview could not play: ${v.dataset.videoPath}`,e)})}
else{stopPreview(v);if(activePreview===v)activePreview=null}
});
},{threshold:.2});
$('.work-card').forEach(card=>mobilePreview.observe(card));
}
// ---- project filters ----
$('#fl button').forEach(b=>b.onclick=()=>{$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.c;$('.gi').forEach(g=>{const show=c==='All'||g.dataset.c===c;if(rm){g.style.display=show?'':'none';return}if(show){g.style.display='';gsap.fromTo(g,{opacity:0,y:30},{opacity:1,y:0,duration:.7,ease:'power3.out'})}else gsap.to(g,{opacity:0,duration:.3,onComplete:()=>g.style.display='none'})});setTimeout(()=>ScrollTrigger.refresh(),800)});
function setS(i){
const s=portfolioData.services[i]; if(!s)return;
$('#sn')[0].textContent=s.number;$('#stt')[0].textContent=s.title;$('#sd')[0].textContent=s.description;
const a=$('#sa')[0];a.style.aspectRatio=s.coverAspect||'16/10';a.innerHTML=s.image?`<img src="${s.image}" alt="${s.title}" loading="lazy" style="object-position:${s.imagePosition||'center'}">`:'';a.dataset.n=s.number;
$('.sv').forEach((e,k)=>e.classList.toggle('on',k===i||rm));
}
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
$('.gi,.st>div,.cta a').forEach(e=>gsap.from(e,{opacity:0,y:40,duration:.9,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%',once:true}}));
gsap.from('.ba',{opacity:0,y:50,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.ba',start:'top 85%',once:true}});
gsap.from('.fb',{yPercent:40,duration:1.4,ease:'power4.out',scrollTrigger:{trigger:'.fw',start:'top 100%',once:true}});
$('.tool').forEach(t=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;t.addEventListener('pointermove',e=>{const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;gsap.to(t,{rotationY:(x-.5)*18,rotationX:-(y-.5)*18,duration:.4})});t.addEventListener('pointerleave',()=>gsap.to(t,{rotationX:0,rotationY:0,duration:.6}))});
}
