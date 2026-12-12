const CFG={pengirim:'Fadlan Ganteng',mulai:'2026-05-28T00:00:00',lilin:15,wa:'6283891528242',ultah:'2027-01-04T00:00:00+08:00',foto:[],musik:'music/lagu.mp3',video:'video/ucapan.mp4',fotoKubus:['images/kubus1.jpg','images/kubus2.jpg','images/kubus3.jpg','images/kubus4.jpg','images/kubus5.jpg','images/kubus6.jpg'],fotoKita:['images/kita1.jpg','images/kita2.jpg','images/kita3.jpg','images/kita4.jpg','images/kita5.jpg','images/kita6.jpg'],fotoKiri:['images/kiri1.jpg','images/kiri2.jpg','images/kiri3.jpg'],fotoKanan:['images/kanan1.jpg','images/kanan2.jpg','images/kanan3.jpg'],musikUlangtahun:'music/lagu-ulangtahun.mp3'};
/* musik: file lagu latar (ganti dengan lagu favoritmu, taruh di folder music/). wa: nomor WhatsApp-mu tanpa tanda plus, contoh '6281234567890'. foto: contoh ['images/foto1.jpg','images/foto2.jpg'] */
const $=id=>document.getElementById(id);
$('from').textContent=CFG.pengirim;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* kelopak melayang */
const pc=$('petals'),pg=pc.getContext('2d');let P=[];
function fit(){pc.width=innerWidth;pc.height=innerHeight}
fit();addEventListener('resize',fit);
function petal(burst){return{x:Math.random()*pc.width,y:burst?-20:Math.random()*pc.height,s:4+Math.random()*7,v:(burst?2.5:.5)+Math.random()*1.2,w:Math.random()*6,r:Math.random()*6,c:['#eadcff','#b98af2','#ffc2da','#d6b3ff'][Math.floor(Math.random()*4)],a:burst?.95:.5}}
for(let i=0;i<34;i++)P.push(petal(false));
function loopP(){
  pg.clearRect(0,0,pc.width,pc.height);
  P.forEach((o,i)=>{o.y+=o.v;o.w+=.02;o.x+=Math.sin(o.w)*.7;o.r+=.02;
    pg.save();pg.translate(o.x,o.y);pg.rotate(o.r);pg.globalAlpha=o.a;pg.fillStyle=o.c;
    pg.beginPath();pg.ellipse(0,0,o.s,o.s*.55,0,0,6.283);pg.fill();pg.restore();
    if(o.y>pc.height+20){P[i]=P.length>60?null:petal(false);P[i]&&(P[i].y=-20)}});
  P=P.filter(Boolean);requestAnimationFrame(loopP)}
if(!calm)loopP();

/* gerbang */
$('open').onclick=()=>{
  $('gate').style.opacity=0;setTimeout(()=>$('gate').style.display='none',1400);
  $('main').classList.add('on');type();
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(e){}
  bgPlay();
};
async function type(){
  const L=['Untuk seseorang yang membuat hari-hariku lebih indah,','hari ini dunia merayakan kamu.'];
  const el=$('typed');
  for(const line of L){for(const ch of line){el.textContent+=ch;await new Promise(r=>setTimeout(r,calm?0:45))}
    el.textContent+=' ';await new Promise(r=>setTimeout(r,500))}
}

/* lilin */
const cs=$('candles');let blown=false;
for(let i=0;i<CFG.lilin;i++){const c=document.createElement('div');c.className='candle';c.innerHTML='<span class="flame"></span>';
  c.onclick=()=>{c.classList.add('out');check()};cs.appendChild(c)}
function check(){if(!blown&&!document.querySelector('.candle:not(.out)'))win()}
function blow(){document.querySelectorAll('.candle:not(.out)').forEach((c,i)=>setTimeout(()=>{c.classList.add('out');check()},i*90))}
$('tap').onclick=blow;
let micOn=false;
async function startMic(){
  if(micOn||blown)return;micOn=true;
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});
    const ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;
    const wake=()=>{if(ac.state==='suspended'&&ac.resume)ac.resume()};wake();['touchstart','touchend','click','pointerdown','keydown'].forEach(ev=>addEventListener(ev,wake,{passive:true}));
    ac.createMediaStreamSource(st).connect(an);const d=new Uint8Array(an.fftSize);let loud=0;
    $('hint').textContent='Mikrofon aktif. Tiup lilinnya, makin kuat tiupanmu makin banyak yang padam 💨';$('mic').textContent='🎤 Mikrofon aktif';
    let bar=$('lvl');if(!bar){const w=document.createElement('div');w.style.cssText='width:min(260px,70vw);height:8px;border-radius:6px;background:#ffffff22;margin:.7rem auto 0;overflow:hidden';bar=document.createElement('i');bar.id='lvl';bar.style.cssText='display:block;height:100%;width:0;background:linear-gradient(90deg,#c9a7ff,#ff8fd0);transition:width .06s';w.appendChild(bar);$('hint').after(w)}
    setTimeout(()=>{if(ac.state!=='running'&&!blown)$('hint').textContent='Ketuk layar sekali supaya mikrofon bisa mendengar tiupanmu 👆'},700);
    duck=true;bgSetVol();
    const stop=()=>{st.getTracks().forEach(t=>t.stop());ac.close();duck=false;bgSetVol()};
    let acc=0;
    (function lp(){an.getByteTimeDomainData(d);let s=0;for(const v of d)s+=(v-128)**2;
      let pk=0;for(const v of d)pk=Math.max(pk,Math.abs(v-128));
      const r=Math.max(Math.sqrt(s/d.length),pk/4);bar.style.width=Math.min(100,r*3)+'%';
      /* makin kuat tiupannya, makin banyak lilin yang padam */
      if(r>8){acc+=r-8;while(acc>=60){const c=document.querySelector('.candle:not(.out)');if(!c)break;c.classList.add('out');acc-=60}check()}
      else acc=Math.max(0,acc-5);
      if(!blown)requestAnimationFrame(lp);else stop()})();
  }catch(e){micOn=false;duck=false;bgSetVol();$('hint').textContent=/FBAN|FBAV|Instagram|Line\/|WhatsApp|TikTok|; wv\)/i.test(navigator.userAgent)?'Mikrofon diblokir di browser dalam aplikasi. Buka alamat ini di Chrome atau Safari, izinkan mikrofon, lalu ketuk 🎤. Atau ketuk lilinnya ya.':'Mikrofon belum aktif. Izinkan mikrofon di browser lalu ketuk 🎤 lagi, atau ketuk lilinnya ya.'}
}
$('mic').onclick=startMic;
let micAuto=false;
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!micAuto){micAuto=true;startMic()}},{threshold:.6}).observe($('cakeSec'));
function win(){
  blown=true;$('hint').textContent='Semoga semuanya terkabul 💜';
  for(let i=0;i<90;i++){const p=petal(true);p.y=-Math.random()*400;P.push(p)}
  if(calm)loopP();
  fireworks();birthday();
  setTimeout(()=>{$('sky').classList.add('on');$('sky').scrollIntoView({behavior:'smooth',block:'center'});heart()},1200);
}

/* rasi bintang berbentuk hati */
function heart(){
  const cv=$('heartCv'),g=cv.getContext('2d'),W=cv.width=cv.clientWidth*2,H=cv.height=cv.clientHeight*2;
  const pts=[];for(let i=0;i<=64;i++){const t=i/64*6.2832;
    pts.push([W/2+16*Math.sin(t)**3*W/38,H/2-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*W/38+H*.02])}
  const bg=Array.from({length:50},()=>[Math.random()*W,Math.random()*H,Math.random()*2.2+.5,Math.random()*6]);
  let k=0,tk=0;
  (function f(){
    g.clearRect(0,0,W,H);tk+=.03;
    bg.forEach(b=>{g.globalAlpha=.3+.3*Math.sin(tk+b[3]);g.fillStyle='#eadcff';g.beginPath();g.arc(b[0],b[1],b[2],0,6.283);g.fill()});
    g.globalAlpha=1;k=Math.min(k+(calm?64:.5),pts.length-1);
    g.strokeStyle='#b98af2aa';g.lineWidth=2;g.beginPath();
    for(let i=0;i<=k;i++){const p=pts[i];i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();
    for(let i=0;i<=k;i++){const p=pts[i],r=(i%4?4:8)+Math.sin(tk*2+i)*1.2;
      g.shadowColor='#ffe3a3';g.shadowBlur=20;g.fillStyle=i%4?'#eadcff':'#ffe3a3';
      g.beginPath();g.arc(p[0],p[1],r,0,6.283);g.fill();g.shadowBlur=0}
    requestAnimationFrame(f)})();
}

/* 15 alasan */
const R=['Senyum kamuu lucuu bangett.','Kamu sabar hadapinn akuu.','Tawa kamuu gemess bangett.','Kamu apa adanya, dan itu lebh dari cukup.','Hal sederhana jadi spesial bangett kl ada kamuu.','Kamu kuat, walau jarang bilang capee .','Perhatian kecil kamuu berarti bangettt.','Kamu buat akuu ingin jadi lebih baik.','Suara kamuu tenangin hati akuu.','Kamu teman cerita terbaik yang akuu punyaa.','Kamu selaluu punya caraa buat bahagiain akuu.','Cara kamuu memperlakukan orang lainn','Kamu selalu ada saat akuu butuhin kamuuu.','Rindu padamu terasa manis.','Karena kamu adalah kamu, Arissa Sabani.'];
R.forEach((t,i)=>{const c=document.createElement('div');c.className='rc';c.innerHTML=`<small>Alasan ${i+1} dari 15</small><p>${t}</p>`;$('rs').appendChild(c)});

/* hitung hari bersama */
const t0=new Date(CFG.mulai).getTime();
function tick(){const s=Math.max(0,Math.floor((Date.now()-t0)/1000));
  $('d').textContent=Math.floor(s/86400);$('h').textContent=Math.floor(s%86400/3600);
  $('m').textContent=Math.floor(s%3600/60);$('s').textContent=s%60}
tick();setInterval(tick,1000);

/* kembang api dan percikan */
const fc=$('fw'),fg=fc.getContext('2d');let F=[];
function fitF(){fc.width=innerWidth;fc.height=innerHeight}fitF();addEventListener('resize',fitF);
function burst(x,y,n=44,big=true){const cols=['#eadcff','#b98af2','#ffc2da','#ffe3a3'];
  for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(big?1.5:.4)+Math.random()*(big?4.5:1.2);
    F.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:cols[Math.floor(Math.random()*4)],s:big?2.4:1.6})}}
(function lf(){fg.clearRect(0,0,fc.width,fc.height);
  F.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.vx*=.99;p.l-=.012;fg.globalAlpha=Math.max(p.l,0);fg.fillStyle=p.c;fg.beginPath();fg.arc(p.x,p.y,p.s,0,6.283);fg.fill()});
  F=F.filter(p=>p.l>0);requestAnimationFrame(lf)})();
function fireworks(){for(let i=0;i<7;i++)setTimeout(()=>burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.4)),i*450)}
addEventListener('pointerdown',e=>{if(!e.target.closest('button,input,.rs'))burst(e.clientX,e.clientY,28)});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Math.random()<.35)burst(e.clientX,e.clientY,1,false)});

/* musik kotak musik (nada lagu ulang tahun, dibuat langsung di browser) */
let AC;
function melody(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  const N=[[392,.75],[392,.25],[440,1],[392,1],[523.25,1],[493.88,2],[392,.75],[392,.25],[440,1],[392,1],[587.33,1],[523.25,2],[392,.75],[392,.25],[783.99,1],[659.25,1],[523.25,1],[493.88,1],[440,1],[698.46,.75],[698.46,.25],[659.25,1],[523.25,1],[587.33,1],[523.25,2]];
  let t=AC.currentTime+.1;const b=.55;
  N.forEach(([f,d])=>{const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();
    o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d*b+.5);
    o.connect(g);o2.connect(g);g.connect(AC.destination);o.start(t);o2.start(t);o.stop(t+d*b+.6);o2.stop(t+d*b+.6);t+=d*b});return t-AC.currentTime+.6}catch(e){return 0}}
/* musik latar: berhenti saat lilin ditiup, lagu ulang tahun diputar, lalu musik latar lanjut lagi */
const bgm=new Audio(CFG.musik);bgm.loop=true;bgm.preload='auto';
let bgWant=true,bgBusy=false,duck=false,bgFd=null;
function bgLevel(){return duck?.1:.5}
function bgSetVol(){if(!bgBusy&&!bgFd)bgm.volume=bgLevel()}
function bgFade(to,ms,done){clearInterval(bgFd);const from=bgm.volume,t0=Date.now();
  bgFd=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/ms);bgm.volume=Math.max(0,Math.min(1,from+(to-from)*k));
    if(k>=1){clearInterval(bgFd);bgFd=null;done&&done()}},40)}
function bgUi(){const on=bgWant;$('mu').textContent=on?'🎵':'🔇';$('mu').style.background=on?'#6b35b8':'';
  $('mu').setAttribute('aria-label',on?'Matikan musik':'Nyalakan musik')}
function bgPlay(){if(!bgWant||bgBusy||!bgm.paused)return;bgm.volume=0;
  const p=bgm.play();(p&&p.catch?p:Promise.resolve()).then(()=>bgFade(bgLevel(),1200)).catch(()=>{})}
function birthday(){
  if(bgBusy)return;bgBusy=true;
  const go=()=>{bgm.pause();const dur=melody();
    setTimeout(()=>{bgBusy=false;bgPlay()},(dur+.8)*1000)};
  if(bgm.paused)go();else bgFade(0,500,go)}
$('mu').onclick=()=>{bgWant=!bgWant;bgUi();
  if(bgWant)bgPlay();else{clearInterval(bgFd);bgFd=null;bgm.pause()}};
bgUi();

/* lentera harapan */
function lantern(txt){const l=document.createElement('div');l.className='lan';l.style.left=(8+Math.random()*78)+'vw';
  l.innerHTML='<i></i><span></span>';l.lastChild.textContent=txt;document.body.appendChild(l);setTimeout(()=>l.remove(),11000)}
$('wb').onclick=()=>{const v=$('wi').value.trim();if(!v){$('wi').focus();return}lantern(v);burst(innerWidth/2,innerHeight*.6,30);$('wi').value=''};
$('wi').onkeydown=e=>{if(e.key==='Enter')$('wb').click()};

/* balon pesan */
const BM=['Kamu cantik, di luar dan di dalam hati kamuuu.','Terima kasih sudah ada di hidup akuu yaaa.','Semoga tahun ini lebih baik dari kemarin.','Aku bangga banget sama kamu.','Jangan lupa bahagia setiap hari yaaa.','Kamu alasan aku sering senyum terusss.','Apa pun mimpimu, aku dukung sayanggg.','Aku sayang kamu, Arissa Zulaikha.'];
BM.forEach((m,i)=>{const b=document.createElement('button');b.className='b';b.style.setProperty('--c',['#8d55d6','#b98af2','#d6b3ff','#ff9ad0'][i%4]);b.style.setProperty('--d',(i*.35)+'s');b.setAttribute('aria-label','Balon '+(i+1));
  b.onclick=()=>{b.classList.add('pop');const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,26);$('bm').textContent=m;setTimeout(()=>b.style.visibility='hidden',300)};$('bls').appendChild(b)});

/* kubus 3D kenangan */
const FC=['Kamu spesial 💜','Cantik apa adanya','Senyummu favoritku','Arissa, 15 tahun','Happy 15th!','Aku sayang kamu'];
const TF=['rotateY(0)','rotateY(90deg)','rotateY(180deg)','rotateY(-90deg)','rotateX(90deg)','rotateX(-90deg)'];
const cube=$('cube');
FC.forEach((t,i)=>{const f=document.createElement('div');f.className='face';f.style.transform=TF[i]+' translateZ(105px)';f.textContent=t;cube.appendChild(f)});
function applyPhotos(L){if(!L.length)return;
  [...cube.children].forEach((f,i)=>{f.style.backgroundImage='url('+L[i%L.length]+')';f.textContent=''});
  const pr=$('portrait');pr.style.backgroundImage='url('+L[0]+')';pr.classList.add('has')}
function shrink(file){return new Promise(res=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onload=()=>{const k=Math.min(1,700/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};
  im.onerror=()=>res(null);im.src=u})}
$('pf').onchange=async e=>{const L=(await Promise.all([...e.target.files].slice(0,6).map(shrink))).filter(Boolean);
  applyPhotos(L);try{localStorage.setItem('arissaFoto',JSON.stringify(L))}catch(x){}};
(()=>{if(CFG.fotoKubus&&CFG.fotoKubus.length){[...cube.children].forEach((f,i)=>{f.style.backgroundImage='url('+CFG.fotoKubus[i%CFG.fotoKubus.length]+')';f.textContent=''});return}
  if(CFG.foto.length){applyPhotos(CFG.foto);return}
  try{applyPhotos(JSON.parse(localStorage.getItem('arissaFoto')||'[]'))}catch(x){}})();
let rx=-22,ry=30,dr=null;const scn=$('scene');
scn.onpointerdown=e=>{dr=[e.clientX,e.clientY];scn.setPointerCapture(e.pointerId);scn.style.cursor='grabbing'};
scn.onpointermove=e=>{if(!dr)return;ry+=(e.clientX-dr[0])*.6;rx-=(e.clientY-dr[1])*.6;dr=[e.clientX,e.clientY]};
scn.onpointerup=scn.onpointercancel=()=>{dr=null;scn.style.cursor='grab'};
(function sp(){if(!dr&&!calm)ry+=.35;cube.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;requestAnimationFrame(sp)})();

/* miring 3D mengikuti jari atau kursor */
function tilt(el){el.style.transition='transform .25s ease-out';
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*18}deg) scale(1.03)`});
  el.addEventListener('pointerleave',()=>el.style.transform='')}
if(!calm)document.querySelectorAll('.cake,.letter,.skywrap,.big,.rc,.cnt div').forEach(tilt);

/* garis kemajuan gulir */
addEventListener('scroll',()=>{const h=document.documentElement;$('pg').style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%'},{passive:true});

/* balas lewat WhatsApp */
$('rb').onclick=()=>{const v=$('rt').value.trim();if(!v){$('rt').focus();return}
  burst(innerWidth/2,innerHeight*.6,40);window.open('https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(v),'_blank')};

/* bintang jatuh */
setInterval(()=>{if(document.hidden||calm)return;const m=document.createElement('div');m.className='met';
  m.style.left=(35+Math.random()*60)+'vw';m.style.top=(Math.random()*40)+'vh';document.body.appendChild(m);setTimeout(()=>m.remove(),1300)},3500);

/* muncul halus saat digulir */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
if(!calm)document.querySelectorAll('.sc > *').forEach(el=>{el.classList.add('rv');io.observe(el)});

/* hati 3D dari titik cahaya */
const hc=$('h3'),hx=hc.getContext('2d');
let HP=[],hA=0,hDr=null;
function hfit(){hc.width=hc.clientWidth*2;hc.height=hc.clientHeight*2}hfit();addEventListener('resize',hfit);
for(let i=0;i<900;i++){const t=Math.random()*6.283,s=Math.random()<.5?1:Math.sqrt(Math.random()),z=(Math.random()-.5)*2*s;
  HP.push([16*Math.sin(t)**3*s,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s,z*9,Math.random()])}
hc.onpointerdown=e=>{hDr=e.clientX;hc.setPointerCapture(e.pointerId)};
hc.onpointermove=e=>{if(hDr!==null){hA+=(e.clientX-hDr)*.012;hDr=e.clientX}};
hc.onpointerup=hc.onpointercancel=()=>{hDr=null};
(function h3(){
  if(hc.width<10)hfit();
  hx.clearRect(0,0,hc.width,hc.height);if(hDr===null&&!calm)hA+=.012;
  const c=Math.cos(hA),s=Math.sin(hA),W=hc.width,k=W/42;
  for(const p of HP){const x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,f=60/(60+z);
    hx.globalAlpha=Math.min(1,Math.max(.25,.35+.65*(f-.75)/.6));
    hx.fillStyle=p[3]>.7?'#ffc2da':p[3]>.4?'#eadcff':'#b98af2';
    hx.beginPath();hx.arc(W/2+x*k*f,W/2+p[1]*k*f-W*.02,(1+f)*1.6,0,6.283);hx.fill()}
  hx.globalAlpha=1;requestAnimationFrame(h3)})();

/* game tangkap 15 balon */
let gcount=0,gon=false,gtimer=null;
function gstop(){gon=false;clearInterval(gtimer)}
function gstart(){
  gcount=0;$('gs').textContent=0;$('gw').textContent='';$('game').innerHTML='';gon=true;$('gst').textContent='🎈 Main lagi';
  clearInterval(gtimer);
  gtimer=setInterval(()=>{if(!gon||document.hidden)return;
    const b=document.createElement('button');b.className='gb';
    b.style.setProperty('--c',['#8d55d6','#b98af2','#d6b3ff','#ff9ad0'][Math.floor(Math.random()*4)]);
    b.style.left=Math.random()*84+'%';b.style.animationDuration=(3.6+Math.random()*2)+'s';b.setAttribute('aria-label','Pecahkan balon');
    b.onclick=()=>{const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,20);b.remove();$('gs').textContent=++gcount;
      if(gcount>=15){gstop();$('game').innerHTML='';$('gw').textContent='Kamu berhasil! 15 balon untuk 15 tahunmu. Aku sayang kamu, Arissa 💜';fireworks();birthday()}};
    $('game').appendChild(b);setTimeout(()=>b.remove(),6000)},600)}
$('gst').onclick=gstart;
let gauto=false;
new IntersectionObserver(e=>{if(e[0].isIntersecting&&!gauto){gauto=true;gstart()}},{threshold:.5}).observe($('game'));

/* ramalan usia 15 */
const FT=['Kita berduaa nikahh, hahahaha.','Kita berduaa sampai tua nantii.','Kita punya anak yang cantikk.','Kita punya anak yang gantengg.','Kita menjadi satu keluarga yang bahagiaa.','kita mempunyai anak yang sholeh dan saleha.','Kita mempunyaii cucu yang gemess.','Dan kita selamanya sampai maut memisahkan.'];
$('fb').onclick=()=>{$('ft').textContent=FT[Math.floor(Math.random()*FT.length)];burst(innerWidth/2,innerHeight*.55,34);$('fb').textContent='🔮 Ramal lagi'};

/* penutup kembang api: I Love U Arissa Zulaikha (di atas dan di bawah tulisan) */
const fin=$('fin'),fx=fin.getContext('2d');let finRun=false;
function snd(){if(!AC)return;try{const n=AC.sampleRate*.35,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
  const s=AC.createBufferSource(),g=AC.createGain(),l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=700;g.gain.value=.1;
  s.buffer=b;s.connect(l);l.connect(g);g.connect(AC.destination);s.start()}catch(e){}}
function finale(){
  if(finRun)return;finRun=true;
  $('fn').scrollIntoView({block:'start',behavior:'instant'});
  const W=fin.width=innerWidth,H=fin.height=innerHeight,ow=Math.min(W,720);
  let ctop=$('fn').querySelector('h2').getBoundingClientRect().top;if(!(ctop>H*.4&&ctop<H))ctop=H*.78;
  const lines=ow<460?['I Love U','Arissa','Zulaikha']:['I Love U','Arissa Zulaikha'],n=lines.length;
  const m=document.createElement('canvas').getContext('2d');m.font='500 100px Jost,system-ui,sans-serif';
  const mw=Math.max(...lines.map(t=>m.measureText(t).width));
  const fs=Math.floor(Math.min(100,100*ow*.9/mw,H*.38/(n>2?3.74:2.49))),lh=fs*1.25,textH=lh*(n-1)+fs*1.24,oh=Math.ceil(textH+20);
  const free=Math.max(80,ctop-30-textH-60),aH=free/2,bH=free/2;
  const aTop=30,aBot=aTop+aH,tTop=aBot+20,tBot=tTop+textH,bTop=tBot+20,bBot=bTop+bH,oy=tTop-10;
  const o=document.createElement('canvas');o.width=ow;o.height=oh;const og=o.getContext('2d');
  og.fillStyle='#fff';og.strokeStyle='#fff';og.lineWidth=2;og.textAlign='center';og.textBaseline='middle';
  og.font=`500 ${fs}px Jost,system-ui,sans-serif`;
  lines.forEach((t,i)=>{const y=10+fs*.62+i*lh;og.fillText(t,ow/2,y);og.strokeText(t,ow/2,y)});
  const d=og.getImageData(0,0,ow,oh).data,st=ow<460?3:4,pts=[];
  for(let y=0;y<oh;y+=st)for(let x=0;x<ow;x+=st)if(d[(y*ow+x)*4+3]>128)pts.push([(W-ow)/2+x,oy+y]);
  const cols=['#ffffff','#eadcff','#b98af2','#ffc2da','#ffe3a3','#ff9ad0'],cx=[W*.22,W*.5,W*.78];
  const pick=()=>cols[Math.floor(Math.random()*cols.length)],rnd=(a,b)=>a+Math.random()*(b-a);
  const ay=aTop+aH*.5,ay0=Math.min(H,aBot+Math.min(80,aH*.9));
  const Q=pts.map((p,i)=>{const a=Math.random()*6.283,v=2+Math.random()*7;
    return{x:cx[i%3],y:ay,vx:Math.cos(a)*v,vy:Math.sin(a)*v,tx:p[0],ty:p[1],c:pick(),s:1.6+Math.random()*1.4,ph:Math.random()*6}});
  let R=[],S=[],FL=[],f=0;
  const types=['peony','ring','heart','willow','crackle','star','spiral','peony'],TY=()=>types[Math.floor(Math.random()*types.length)];
  function shell(x,y0,ty,type){const k=y0>bTop?26:30;R.push({x,y:y0,ty,v:(ty-y0)/k,type,c:pick()})}
  function up(){shell(W*rnd(.08,.92),ay0,rnd(aTop,aBot),TY())}
  function down(){shell(W*rnd(.08,.92),Math.min(H,ctop-10),rnd(bTop,bBot),TY())}
  function boom(x,y,type,c){
    if(type==='willow')c='#ffe3a3';
    const c2=pick();FL.push({x,y,l:1,c});snd();
    const add=(k,fn,dec,w,fl)=>{for(let i=0;i<k;i++){const v=fn(i/k*6.283);S.push({x,y,px:x,py:y,vx:v[0],vy:v[1],l:1,d:dec*(.8+Math.random()*.4),c:Math.random()<.72?c:c2,w:w,fl:fl})}};
    const rad=(a,b)=>()=>{const t=rnd(0,6.283),v=rnd(a,b);return[Math.cos(t)*v,Math.sin(t)*v]};
    if(type==='ring'){add(56,t=>[Math.cos(t)*4.4,Math.sin(t)*4.4],.012,2);add(28,t=>[Math.cos(t)*2.4,Math.sin(t)*2.4],.014,2)}
    else if(type==='heart')add(80,t=>[16*Math.sin(t)**3*.26,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.26],.011,2.2);
    else if(type==='star')add(90,t=>{const q=t/6.283*10,i=Math.floor(q),fr=q-i,a1=i*Math.PI/5-Math.PI/2,a2=(i+1)*Math.PI/5-Math.PI/2,r1=i%2?.42:1,r2=(i+1)%2?.42:1;
      return[(r1*Math.cos(a1)*(1-fr)+r2*Math.cos(a2)*fr)*4.8,(r1*Math.sin(a1)*(1-fr)+r2*Math.sin(a2)*fr)*4.8]},.011,2.2);
    else if(type==='spiral')add(100,t=>{const u=t/6.283,a=u*18.85,v=.8+u*4.2;return[Math.cos(a)*v,Math.sin(a)*v]},.012,2);
    else if(type==='willow')add(80,rad(1.2,4.2),.006,1.4);
    else if(type==='crackle')add(110,rad(1.5,5),.013,1.6,true);
    else{add(100,rad(1.5,5),.014,2);add(40,rad(.6,2),.016,2)}
  }
  const A=30,B=75,C=420;
  (function run(){
    fx.globalCompositeOperation='source-over';fx.clearRect(0,0,W,H);fx.globalCompositeOperation='lighter';f++;
    if(f<A){cx.forEach(c=>{const y=ay0-(ay0-ay)*(f/A);fx.globalAlpha=1;fx.fillStyle='#ffe3a3';fx.beginPath();fx.arc(c,y,3,0,6.283);fx.fill();fx.globalAlpha=.4;fx.fillRect(c-1,y,2,40)})}
    else Q.forEach(p=>{
      if(f<B){p.x+=p.vx;p.y+=p.vy;p.vx*=.93;p.vy*=.93}
      else if(f<C){p.vx+=(p.tx-p.x)*.012;p.vy+=(p.ty-p.y)*.012;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy}
      else{p.vy+=.12;p.x+=p.vx*.5;p.y+=p.vy}
      const fade=f>C?Math.max(0,1-(f-C)/100):1;
      fx.globalAlpha=fade*(f<C?.65+.35*Math.sin(f*.12+p.ph):1);fx.fillStyle=p.c;fx.beginPath();fx.arc(p.x,p.y,p.s,0,6.283);fx.fill()});
    if(f>15&&f<C-10){if(f%9===0)up();if(f%13===5)down()}
    if(f===220)for(let i=0;i<5;i++){setTimeout(up,i*120);setTimeout(down,i*120+60)}
    if(f===C-30)for(let i=0;i<9;i++){setTimeout(up,i*100);setTimeout(down,i*100+50)}
    if(f>C-50&&f<C+30&&f%2===0)for(let i=0;i<6;i++)S.push({x:rnd(0,W),y:rnd(aTop,aBot),px:0,py:0,vx:rnd(-.3,.3),vy:rnd(.2,.8),l:1,d:.02,c:pick(),w:1.3,fl:true});
    R=R.filter(r=>{r.y+=r.v;S.push({x:r.x,y:r.y,px:r.x,py:r.y+8,vx:(Math.random()-.5)*.4,vy:.6,l:.5,d:.08,c:'#ffe3a3',w:1.2});
      fx.globalAlpha=1;fx.fillStyle='#fff';fx.fillRect(r.x-1,r.y-1,3,3);
      if(r.y<=r.ty){boom(r.x,r.y,r.type,r.c);return false}return true});
    FL=FL.filter(q=>{q.l-=.07;if(q.l<=0)return false;const g=fx.createRadialGradient(q.x,q.y,0,q.x,q.y,110);
      g.addColorStop(0,q.c);g.addColorStop(1,'transparent');fx.globalAlpha=.28*q.l;fx.fillStyle=g;fx.beginPath();fx.arc(q.x,q.y,110,0,6.283);fx.fill();return true});
    S=S.filter(s=>{s.px=s.x;s.py=s.y;s.vx*=.975;s.vy=s.vy*.975+.045;s.x+=s.vx;s.y+=s.vy;s.l-=s.d;
      if(s.l<=0)return false;fx.globalAlpha=Math.min(1,s.l*1.4)*(s.fl&&Math.random()<.4?.15:1);fx.strokeStyle=s.c;fx.lineWidth=s.w;
      fx.beginPath();fx.moveTo(s.px,s.py);fx.lineTo(s.x,s.y);fx.stroke();return true});
    if(f<C+170)requestAnimationFrame(run);else{fx.globalCompositeOperation='source-over';fx.clearRect(0,0,W,H);finRun=false}
  })();
}
$('fnb').onclick=()=>{finale();birthday()};
/* kembang api hanya menyala setelah tombol diklik */

/* perjalanan kita (ubah tanggal dan isinya sesukamu) */
const TL=[
  {d:'28 Mei 2026',t:'Hari kita jadian',x:'Awal dari semua cerita bahagia kita.'},
  {d:'28 November 2026',t:'Enam bulan bersama',x:'Setengah tahun penuh tawa dan cerita.'},
  {d:'28 Desember 2026',t:'Tujuh bulan bersama',x:'Satu bulan lagi dari setengah tahun kita, dan rasanya makin sayang sama kamuu.'},
  {d:'Hari ini',t:'Ulang tahunmu yang ke-15',x:'Hari paling spesial untuk perempuan paling spesial.'},
  {d:'Selanjutnya',t:'Masih banyak hari bahagia',x:'Aku mau ada kamu didalamnya.'}];
TL.forEach(t=>{const e=document.createElement('div');e.className='ti';e.innerHTML='<small></small><b></b><p></p>';
  e.children[0].textContent=t.d;e.children[1].textContent=t.t;e.children[2].textContent=t.x;$('tl2').appendChild(e);
  if(!calm){e.classList.add('rv');io.observe(e)}});

/* surat rahasia terkunci */
const PIN='28052026',SECRET='SAYANGGKUUUU CINTAKUUUU SEMESTAKUUU ISTRIKUUUUUU, KL KAMUUU BACAA SURATT INII BERARTII KAMUU INGETT INII HARII PALING SPESIAL BUATT KAMUUU, HARII DIMANAA KAMUU DILAHIRKANN KE DUNIAA INIII SEBAGAII PEREMPUANN YANG LUCUUU BANGETTT, NTAHHH SEBAHAGIAA APAAA MAMA KAMUUU PUNYAA ANAK SEPERTII KAMUU🥺🤍 SEMOGAAA SETIAP LANGKAH KAMUU SELALUU DIMUDAHKAN YAA SAYANGGG, DAN SEMOGAA APAA YANG KAMUU HARAPINN SEGERA TERCAPAIII, OHH IYAAAA KL MISALNYAA HARAPAN ITUU SUDAA TERCAPAI SEMOGAA MASII ADAA AKUU DIDALAMNYAA YANG NEMENINN KAMUUU🤍🤍 SELAMATT ULANG TAHUNN ISTRIKUUUU PANJANGG UMURR, SEHATT TERUSSS, TETAP JADII PEREMPUAN YANG AKUU KENAL DANN SAYANGGG SAMAA AKUUU TERUSSSS 🤍🤍 MAKASIII YAA SAYANGGG BUATT SEMUANNYAAA AKUU BAKAL SELALUU BERUSAHAA BUATT KAMUU BAHAGIAA DENGAN CARA AKUU SENDIRII🤍🤍LOVEUUUU ISTRIKUUUUU MUAAHHHHH 🥺🤍💜💜';
let unl=false;
$('pb').onclick=async()=>{
  if($('pin').value===PIN){
    if(unl)return;unl=true;$('pm').textContent='';$('sl').hidden=false;burst(innerWidth/2,innerHeight*.5,50);
    for(const ch of SECRET){$('slt').textContent+=ch;await new Promise(r=>setTimeout(r,calm?0:35))}
  }else{$('pm').textContent='Belum tepat. Coba ingat lagi tanggal lengkap hari kita jadian 💜';
    $('pin').animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:300})}};
$('pin').onkeydown=e=>{if(e.key==='Enter')$('pb').click()};

/* pelukan virtual: tahan tombol */
let hv=0,ht=null,hdone=false;const hb=$('hugb');
function hstep(){hv=Math.min(100,hv+1.4);$('hfill').style.height=hv+'%';
  if(hv>=100&&!hdone){hdone=true;clearInterval(ht);$('hgm').textContent='Pelukan terkirim 🤗 Aku peluk kamu erat-erat dari sini, Sayanggg.';
    const r=hb.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,60);if(navigator.vibrate)navigator.vibrate([60,40,60])}}
hb.onpointerdown=e=>{e.preventDefault();hv=0;hdone=false;$('hgm').textContent='';clearInterval(ht);ht=setInterval(hstep,40)};
hb.onpointerup=hb.onpointerleave=hb.onpointercancel=()=>{clearInterval(ht);if(!hdone){hv=0;$('hfill').style.height='0'}};

/* kapsul waktu: pesan untuk usia 16 */
try{const sv=localStorage.getItem('kapsul');if(sv){$('kt').value=sv;$('km').textContent='Pesanmu masih tersimpan di kapsul, menunggu usia 16 💜'}}catch(e){}
$('kb').onclick=()=>{const v=$('kt').value.trim();if(!v){$('kt').focus();return}
  try{localStorage.setItem('kapsul',v)}catch(e){}
  $('km').textContent='Tersimpan! Kapsulnya akan menunggumu sampai usia 16 ⏳💜';burst(innerWidth/2,innerHeight*.6,30)};

/* tombol love */
let n=0;$('love').onclick=()=>{$('n').textContent=++n;
  const f=document.createElement('span');f.className='fl';f.textContent=['💜','💖','💕','🤍'][n%4];
  const r=$('love').getBoundingClientRect();f.style.left=r.left+r.width/2+(Math.random()*70-35)+'px';f.style.top=r.top+'px';
  document.body.appendChild(f);setTimeout(()=>f.remove(),1500)};


/* ===== TAMBAHAN: pembuka (hitung mundur, kado, surat) dan galeri kenangan =====
   ultah: tanggal ulang tahun Arissa dengan jam Malaysia (+08:00), contoh '2026-12-25T00:00:00+08:00'. Kosongkan kalau tidak mau hitung mundur
   (tombol langsung bisa dibuka). Untuk membuka sebelum harinya (hanya kamu), tambahkan #bukaduluan di akhir alamat website. */
(()=>{
  const it=$('intro');if(!it)return;
  const getPhotos=()=>{if(CFG.foto&&CFG.foto.length)return CFG.foto;
    try{return JSON.parse(localStorage.getItem('arissaFoto')||'[]')}catch(e){return[]}};
  const polaroid=(src,cap)=>{const p=document.createElement('div');p.className='pol';
    const im=document.createElement('div');im.className='pimg'+(src?'':' ph');
    if(src)im.style.backgroundImage='url('+JSON.stringify(src)+')';else im.textContent='💜';
    p.appendChild(im);
    if(cap){const c=document.createElement('span');c.className='pcap';c.textContent=cap;p.appendChild(c)}
    return p};

  /* hati-hati melayang di latar */
  if(!calm){const ib=$('ib');for(let i=0;i<14;i++){const h=document.createElement('span');h.textContent='♥';
    h.style.cssText='left:'+Math.random()*100+'%;font-size:'+(40+Math.random()*90)+'px;animation-duration:'+(14+Math.random()*14)+'s;animation-delay:-'+Math.random()*20+'s';ib.appendChild(h)}}

  /* 1. hitung mundur */
  const TGT=CFG.ultah?new Date(CFG.ultah).getTime():0;
  const locked=()=>!!(TGT&&TGT>Date.now()&&location.hash!=='#bukaduluan');
  const two=v=>String(v).padStart(2,'0');
  function tick(){const d=TGT?Math.max(0,TGT-Date.now()):0,
      v=[Math.floor(d/864e5),Math.floor(d/36e5)%24,Math.floor(d/6e4)%60,Math.floor(d/1e3)%60];
    ['cdD','cdH','cdM','cdS'].forEach((k,i)=>$(k).textContent=two(v[i]));
    const L=locked();$('i1b').disabled=L;$('i1h').textContent=L?'Kejutannya terbuka saat harinya tiba 💜':''}
  tick();const cdt=setInterval(tick,1000);
  const show=n=>{it.querySelectorAll('.ist').forEach(e=>e.classList.toggle('on',e.id==='s'+n));
    const b=it.querySelector('#s'+n+' button');b&&b.focus({preventScroll:true})};
  $('i1b').onclick=()=>{if(locked())return;clearInterval(cdt);bgPlay();show(2)};

  /* 2. kado */
  let opened=false;
  $('gift').onclick=()=>{if(opened)return;opened=true;$('gift').classList.add('open');
    if(!calm)for(let i=0;i<20;i++){const c=document.createElement('span');c.className='ch';c.textContent=['💜','💖','💕','✨'][i%4];
      const a=Math.random()*6.283,r=90+Math.random()*130;
      c.style.cssText='--dx:'+Math.cos(a)*r+'px;--dy:'+(Math.sin(a)*r-40)+'px;--rt:'+(Math.random()*120-60)+'deg';
      $('s2').appendChild(c);setTimeout(()=>c.remove(),1500)}
    setTimeout(()=>{edgePhotos();show(3)},calm?150:1500)};

  /* 3. surat cinta dengan foto yang muncul di pinggir layar */
  const EDGE=[{s:'left',x:'3%',y:'5%',r:-9,d:.4},{s:'right',x:'4%',y:'8%',r:8,d:.8},{s:'left',x:'14%',y:'19%',r:6,d:1.2},
              {s:'left',x:'4%',y:'76%',r:-6,d:1.6},{s:'right',x:'5%',y:'80%',r:9,d:2},{s:'right',x:'19%',y:'88%',r:-7,d:2.4}];
  function edgePhotos(){const L=getPhotos(),box=$('edge');box.textContent='';
    const n={left:0,right:0};
    EDGE.forEach((e,i)=>{const S=e.s==='left'?CFG.fotoKiri:CFG.fotoKanan,k=n[e.s]++;const p=polaroid(S&&S.length?S[k%S.length]:(L.length?L[i%L.length]:''),'');
      p.style.cssText+=';'+e.s+':'+e.x+';top:'+e.y+';--r:'+e.r+'deg;--d:'+e.d+'s;--fx:'+(e.s==='left'?'-70px':'70px');box.appendChild(p)})}
  $('i3b').onclick=()=>{it.style.opacity=0;setTimeout(()=>it.remove(),900)};

  /* galeri kenangan (ditambahkan setelah "Perjalanan kita") */
  const CAPS=['Kenangan pertama kita','Hari yang selalu kuingat','Senyummu favoritku','Petualangan kecil kita','Hari biasa yang jadi istimewa','Masih banyak lagi'];
  function gallery(L){const g=$('pgrid');g.textContent='';
    const n=L.length?Math.min(L.length,9):6;
    for(let i=0;i<n;i++){const p=polaroid(L.length?L[i]:'','');
      p.style.setProperty('--r',((i%3)-1)*3.5+(i%2?1.5:-1.5)+'deg');
      p.onclick=()=>p.classList.toggle('up');g.appendChild(p)}}
  gallery(CFG.fotoKita&&CFG.fotoKita.length?CFG.fotoKita:getPhotos());
  if(!calm){$('pgrid').classList.add('rv');io.observe($('pgrid'))}
  const _ap=applyPhotos;applyPhotos=function(L){_ap(L);if(!(CFG.fotoKita&&CFG.fotoKita.length))gallery(L)};
})();


/* ===== TAMBAHAN: lagu berganti saat kue ulang tahun muncul =====
   musik (lagu awal) diputar sejak hitung mundur dibuka. Begitu kue muncul di layar, berganti ke musikUlangtahun. */
(()=>{
  let swapped=false;
  function swapSong(){
    if(swapped||!CFG.musikUlangtahun)return;swapped=true;
    const go=()=>{bgm.pause();bgm.src=CFG.musikUlangtahun;if(bgWant&&!bgBusy)bgPlay()};
    if(!bgm.paused&&bgWant&&!bgBusy)bgFade(0,700,go);else go();
  }
  new IntersectionObserver(e=>{if(e[0].isIntersecting)swapSong()},{threshold:.6}).observe($('cakeSec'));
})();

/* video ucapan: musik latar berhenti saat video diputar */
(()=>{const v=$('vid');if(!CFG.video)return;v.src=CFG.video;v.parentNode.classList.add('has');
  v.addEventListener('play',()=>{bgBusy=true;clearInterval(bgFd);bgFd=null;bgm.pause()});
  const back=()=>{bgBusy=false;bgPlay()};
  v.addEventListener('pause',back);v.addEventListener('ended',back)})();

/* lihat foto Arissa (sama dengan foto di kubus) */
(()=>{const lb=$('lb'),sc=$('lbs'),nn=$('lbn');
  const L=()=>[...cube.children].map(f=>(f.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/)||[])[1]).filter(Boolean);
  const upd=()=>{const n=sc.children.length;nn.textContent=n?(Math.round(sc.scrollLeft/sc.clientWidth)+1)+' / '+n:''};
  $('lf').onclick=()=>{const P=L();sc.textContent='';P.forEach((u,i)=>{const im=new Image();im.src=u;im.alt='Foto Arissa '+(i+1);sc.appendChild(im)});
    lb.hidden=false;sc.scrollLeft=0;upd();$('lbx').focus({preventScroll:true})};
  sc.addEventListener('scroll',upd);
  const close=()=>{lb.hidden=true};$('lbx').onclick=close;
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();
    if(e.key==='ArrowRight')sc.scrollBy({left:sc.clientWidth,behavior:'smooth'});if(e.key==='ArrowLeft')sc.scrollBy({left:-sc.clientWidth,behavior:'smooth'})})})();