const F={
"Animation":"Keyframes on almost everything, with simple and pro graphs|Bezier, bounce, elastic, cyclic, random, steps and overshoot easing|In, out and loop animations, transitions and camera moves|Record movement by dragging while it plays|Character animator: cut a drawing or manga panel into parts, set joints, let hair and clothes wave",
"Speed":"0.05x to 100x|Speed curves, time remap and velocity|Reverse and freeze frame|Twixtor and smooth slow motion",
"Effects":"Over 2,600, each drawn and checked, with previews and descriptions|Liquid glass, beat-synced BPM effects, linear burn, time slices, wipes",
"AI on your device":"No account or credits|Auto captions, including word by word|Remove background or objects|Enhance, reduce noise, AI smooth|Cut silence, cut to the beat|Follow the person, split a character into layers",
"Sound":"Volume up to 500%|Equalizer, reverb, echo, compressor|Voice filters, recording, text to speech|Beat marks",
"Tools":"Downloader, compress, trim, merge|GIF maker, extract audio, convert|Slow motion, frame grab, image enhance|Project importer",
"Import":"Alight Motion links, QR codes and XML|After Effects .aep, .aepx, .aet and .ffx, with a report of what couldn’t come over",
"Export":"MP4, MOV, MKV, WebM, GIF, image sequence|Single frame, audio only, project bundle|Up to 4K and 240 fps|Transparent background, motion blur, frame interpolation",
"Your look":"Maki, CapCut, Blurrr and Node Video layouts, plus After Effects on Windows|Home screen designer: describe it or show a picture|Themes, accent colors, liquid glass, optimize mode"};
const $=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const h=document.querySelector('h1:not([id])');
if(h)h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span style="animation-delay:${i*.08}s">${w}</span>`).join(' ');
if($('tick'))$('tick').innerHTML+=$('tick').innerHTML;
function chips(box,names,pick){names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',!i);b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute('aria-pressed',x==b));pick(i,n)};box.append(b)})}
if($('grid')){
const draw=k=>{$('grid').innerHTML=Object.entries(F).filter(e=>k=='All'||e[0]==k).map(([n,v])=>`<div class="card reveal"><h3>${n}</h3><ul><li>${v.split('|').join('</li><li>')}</li></ul></div>`).join('');watch()};
chips($('filters'),['All',...Object.keys(F)],(i,n)=>draw(n));setTimeout(()=>draw('All'))}
if($('tabs')){
const files=['editor','capcut','blurrr','node'],v=$('view');
chips($('tabs'),['Maki','CapCut','Blurrr','Node Video'],(i,n)=>{v.animate([{transform:'rotateY(90deg)',opacity:0},{transform:'none',opacity:1}],{duration:still?0:500,easing:'cubic-bezier(.2,1.4,.4,1)'});v.src=`assets/${files[i]}.jpg`;v.alt=n+' layout'})}
function watch(){const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('on');o.unobserve(t);
t.querySelectorAll('[data-n]').forEach(b=>{const s=performance.now(),run=now=>{const p=Math.min(1,(now-s)/1400);b.textContent=Math.round(b.dataset.n*(1-(1-p)**3)).toLocaleString()+b.dataset.s;if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run)})}),{threshold:.1});
document.querySelectorAll('.reveal:not(.on)').forEach(e=>o.observe(e))}
document.querySelectorAll('.shots figure').forEach(e=>e.classList.add('reveal'));watch();
addEventListener('scroll',()=>$('bar').style.scale=`${scrollY/Math.max(1,document.body.scrollHeight-innerHeight)} 1`,{passive:true});
addEventListener('pointermove',e=>document.querySelectorAll('.card,.stats div').forEach(t=>{const r=t.getBoundingClientRect();t.style.setProperty('--x',e.clientX-r.x+'px');t.style.setProperty('--y',e.clientY-r.y+'px')}));
if(!still){
const c=$('sky'),g=c.getContext('2d'),size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
const dots=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),s:3+Math.random()*7,v:.0008+Math.random()*.002}));
(function loop(){g.clearRect(0,0,c.width,c.height);dots.forEach(d=>{d.y=(d.y-d.v+1)%1;g.save();g.translate(d.x*c.width,d.y*c.height);g.rotate(d.y*20);g.fillStyle='#2be66a88';g.fillRect(-d.s/2,-d.s/2,d.s,d.s);g.restore()});requestAnimationFrame(loop)})()}
if($('dl'))fetch('version.json',{cache:'no-store'}).then(r=>r.json()).then(d=>{
if(d.install){$('install').href=d.install;$('install').textContent='Install now'}
if(!d.file){$('notes').textContent='The first release is coming soon.';return}
$('ver').textContent='Maki Motion '+d.version;$('dl').href=d.file;$('dl').hidden=false;$('notes').textContent=d.notes})
.catch(()=>$('notes').textContent='Couldn’t load the latest version. Refresh to try again.');
