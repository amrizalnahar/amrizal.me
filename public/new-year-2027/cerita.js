const $ = s => document.querySelector(s);
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const acak = (a,b) => a + Math.random()*(b-a);
const pilih = a => a[Math.random()*a.length|0];

// Nama, isi surat, musik, dan alamat pengiriman datang dari halaman (window.TAHUN_BARU).
const {slug, nama:NAMA, pengirim:PENGIRIM, surat:SURAT, musik:FILE_MUSIK, endpoint:ENDPOINT} = window.TAHUN_BARU;

document.title = `Kembang api untuk ${NAMA}`;
document.querySelectorAll('[data-nama]').forEach(e => e.textContent = NAMA);
{ // nama di badan roket: maksimal dua baris, ukurannya menyesuaikan
  const el = $('#namaRoket'), kata = NAMA.split(' '); let baris = [NAMA];
  if (kata.length > 1) { let b = 1, min = 99; for (let i=1;i<kata.length;i++) { const p = Math.max(kata.slice(0,i).join(' ').length, kata.slice(i).join(' ').length); if (p < min) { min = p; b = i; } }
    baris = [kata.slice(0,b).join(' '), kata.slice(b).join(' ')]; }
  const uk = Math.min(baris.length>1 ? 29 : 42, 138/(Math.max(...baris.map(b => b.length))*.6));
  el.setAttribute('font-size', uk);
  baris.forEach((b,i) => { const t = document.createElementNS('http://www.w3.org/2000/svg','tspan'); t.setAttribute('x',0); t.setAttribute('y',(i-(baris.length-1)/2)*uk*1.15); t.textContent = b; el.append(t); });
}
$('#ket').textContent = `${PENGIRIM} akan membaca harapan ini.`;
{
  const isi = $('#isi'), h = document.createElement('h2');
  h.textContent = `Untuk ${NAMA},`; isi.append(h);
  for (const t of SURAT) { const p = document.createElement('p'); p.textContent = t.replaceAll('{nama}', NAMA); isi.append(p); }
  const p = document.createElement('p'), s = document.createElement('span');
  p.className = 'ttd'; p.textContent = 'Dengan sayang,'; s.textContent = PENGIRIM; p.append(s); isi.append(p);
}

/* ---------- ilustrasi kartu: letusan kembang api dan rangkaian bunga ---------- */
{
  let bibit = 27; const r = (a,b) => a+(bibit = bibit*16807%2147483647)/2147483647*(b-a); // acak tetap, gambarnya selalu sama
  const letus = (x,y,R,n,w,w2) => { let o = ''; for (let i=0;i<n;i++) { const a = i/n*6.283, u = i%2 ? R : R*.72, cx = Math.cos(a), sy = Math.sin(a), f = v => v.toFixed(1);
      o += `<path d="M${f(x+cx*u*.24)} ${f(y+sy*u*.24)}L${f(x+cx*u*.9)} ${f(y+sy*u*.9)}" stroke="${i%2?w:w2}"/><circle cx="${f(x+cx*u)}" cy="${f(y+sy*u)}" r="${i%2?2.3:1.7}" fill="${i%2?w2:w}"/>`; }
    return `<g stroke-width="1.6" stroke-linecap="round">${o}</g>`; };
  const daun = (x,y,p,sudut,w) => `<path transform="translate(${x} ${y}) rotate(${sudut})" d="M0 0C${p*.28} ${-p*.3} ${p*.24} ${-p*.75} 0 ${-p}C${-p*.24} ${-p*.75} ${-p*.28} ${-p*.3} 0 0Z" fill="${w}"/>`;
  const bunga = (x,y,R,w,w2,n=6) => { const k = (q,s,c,g) => Array.from({length:n},(_,i) => `<path transform="rotate(${i*360/n+g}) scale(${s})" d="M0 0C${-q*.62} ${-q*.35} ${-q*.5} ${-q} 0 ${-q*.94}C${q*.5} ${-q} ${q*.62} ${-q*.35} 0 0Z" fill="${c}"/>`).join('');
    return `<g transform="translate(${x} ${y}) rotate(${r(0,60).toFixed()})">${k(R,1,w,0)}${k(R,.66,w2,180/n)}<circle r="${R*.17}" fill="#f3b548"/><circle r="${R*.08}" fill="#b8661f"/></g>`; };
  const svg = (kelas, kotak, isi, muat) => `<svg class="${kelas}" viewBox="${kotak}" preserveAspectRatio="${muat}" aria-hidden="true">${isi}</svg>`;
  const M='#ef6f6c', J='#f9b4ab', K='#fff1e0', P='#c23b5a', H='#1f6f6b', T='#0f4a52';
  let bintangKecil = ''; for (let i=0;i<46;i++) bintangKecil += `<circle cx="${r(0,360).toFixed()}" cy="${r(0,330).toFixed()}" r="${r(.5,1.5).toFixed(1)}" fill="#fff3e2" opacity="${r(.35,.9).toFixed(1)}"/>`;
  const langit = bintangKecil + letus(180,92,66,30,'#ffd27a','#fff1cf') + letus(62,132,34,22,'#ffa9a3','#ffe0d6') + letus(300,134,36,22,'#8fe0d2','#e2fff6') + letus(92,58,18,14,'#8fe0d2','#fff') + letus(270,54,19,14,'#ffa9a3','#fff');
  const kebun = [[18,120,80,-28,T],[52,120,96,-14,H],[92,130,72,8,T],[128,140,62,-20,H],[180,150,66,0,T],[232,140,62,20,H],[268,130,74,-8,T],[308,120,98,14,H],[342,120,82,28,T],[150,150,60,-38,H],[210,150,60,38,T]].map(a => daun(...a)).join('')
    + bunga(112,112,27,J,K) + bunga(250,112,27,J,K) + bunga(38,104,42,M,J) + bunga(324,104,42,M,J) + bunga(182,124,31,P,M) + bunga(80,140,30,K,J) + bunga(282,140,30,K,J) + bunga(144,146,24,M,J) + bunga(220,146,24,M,J) + bunga(6,146,28,P,M) + bunga(354,146,28,P,M);
  $('#label').insertAdjacentHTML('afterbegin', svg('letusan','0 0 360 330',langit,'xMidYMin slice') + svg('bunga','0 0 360 150',kebun,'xMidYMax meet'));
  const pita = [30,75,120,165,210,255,300,345].map((x,i) => daun(x+18,4,38,180+(i%2?18:-18),i%2?H:T)).join('')
    + [[8,8,30,M,J],[58,6,22,J,K],[100,4,27,P,M],[146,6,20,K,J],[186,4,25,M,J],[230,6,21,J,K],[272,4,27,P,M],[316,6,21,K,J],[354,8,30,M,J]].map(a => bunga(...a)).join('');
  $('#isi').insertAdjacentHTML('afterbegin', svg('pita','0 0 360 46',pita,'xMidYMin meet'));
}
addEventListener('keydown', () => document.body.classList.add('papan'));
addEventListener('pointerdown', () => document.body.classList.remove('papan'));

/* =====================================================================
   SUARA (disintesis langsung, tanpa file)
   ===================================================================== */
const Suara = (() => {
  let ctx, induk, musik, efek, gema, derau, nyala = true, berikut = 0, i = 0, el;
  const n = {C:60,D:62,E:64,F:65,G:67,A:69,B:70,c:72,d:74};
  // Auld Lang Syne (domain publik): [nada, ketukan]
  const lagu = 'C1 F1.5 F.5 F1 A1 G1.5 F.5 G1 A1 F1.5 F.5 A1 c1 d3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 A1 F1.5 D.5 D1 C1 F3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 d1 c1.5 A.5 A1 c1 d3 d1 c1.5 A.5 A1 F1 G1.5 F.5 G1 A1 F1.5 D.5 D1 C1 F3'
    .split(' ').map(t => [n[t[0]], +t.slice(1)]);
  const F=[41,53,57,60], C=[36,52,55,58], Bb=[34,53,58,62], Dm=[38,53,57,62];
  const akor = [F,C,F,Bb,F,C,Dm,F, F,C,F,Bb,F,C,Dm,F];
  const KETUK = 60/76, hz = m => 440*2**((m-69)/12);

  function mulai() {
    if (ctx) { ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { navigator.audioSession.type = 'playback'; } catch {} // iPhone: tetap bersuara saat mode senyap
    ctx = new AC();
    const komp = ctx.createDynamicsCompressor(); komp.connect(ctx.destination);
    induk = ctx.createGain(); induk.connect(komp);
    musik = ctx.createGain(); musik.gain.value = .5; musik.connect(induk);
    efek = ctx.createGain(); efek.gain.value = .5; efek.connect(induk);
    derau = ctx.createBuffer(1, ctx.sampleRate*2, ctx.sampleRate);
    const d = derau.getChannelData(0); for (let k=0;k<d.length;k++) d[k] = Math.random()*2-1;
    const ir = ctx.createBuffer(2, ctx.sampleRate*3, ctx.sampleRate);
    for (let c=0;c<2;c++){ const x = ir.getChannelData(c); for (let k=0;k<x.length;k++) x[k] = (Math.random()*2-1)*(1-k/x.length)**3; }
    gema = ctx.createConvolver(); gema.buffer = ir; const g = ctx.createGain(); g.gain.value=.32; gema.connect(g).connect(induk);
    if (FILE_MUSIK) { el = new Audio(FILE_MUSIK); el.loop = true; el.volume = .6; el.play().catch(()=>{}); }
    else { berikut = ctx.currentTime + 2.2; setInterval(jadwal, 200); }
  }
  function nada(m, t, lama, vol, kotak) {
    const g = ctx.createGain(); g.connect(musik); g.connect(gema);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol, t+(kotak?.004:.05)); g.gain.exponentialRampToValueAtTime(.0001, t+lama);
    for (const [k,v] of kotak ? [[1,1],[4,.18],[6.27,.05]] : [[1,1],[2,.2]]) {
      const o = ctx.createOscillator(), a = ctx.createGain(); a.gain.value = v; o.type='sine'; o.frequency.value = hz(m)*k;
      o.connect(a).connect(g); o.start(t); o.stop(t+lama);
    }
  }
  function putaran(t0) {
    let b = 0;
    for (const [m,l] of lagu) { nada(m+12, t0+b*KETUK+acak(0,.012), 2.4, .26, true); b += l; }
    akor.forEach((a,k) => { const t = t0+(1+k*4)*KETUK;
      nada(a[0]+12, t, 3.4, .2); [1,2,3,2].forEach((x,j) => nada(a[x], t+j*KETUK, 2, .1)); });
    return t0 + 66*KETUK;
  }
  function jadwal(){ if (ctx.state==='running' && ctx.currentTime > berikut-1) berikut = putaran(Math.max(berikut, ctx.currentTime+.1)); }
  function desis(t, lama, f0, f1, vol, tipe='bandpass', q=1) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = derau; f.type = tipe; f.Q.value = q; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+lama);
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+lama);
    s.connect(f).connect(g); g.connect(efek); g.connect(gema); s.start(t, Math.random()); s.stop(t+lama);
  }
  const siap = () => ctx && nyala && ctx.state==='running';
  return { mulai,
    sumbu(l){ if (siap()) { const t=ctx.currentTime; desis(t,l,5000,7000,.12,'highpass'); for(let k=0;k<22;k++) desis(t+acak(0,l),.03,4000,2500,.2); } },
    luncur(){ if (siap()) desis(ctx.currentTime,.9,500,2600,.16,'bandpass',3); },
    ledak(b=1){ if (!siap()) return; const t = ctx.currentTime+.12;
      desis(t,1.1,900,60,.75*b,'lowpass');
      const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(95,t); o.frequency.exponentialRampToValueAtTime(32,t+.5);
      g.gain.setValueAtTime(.6*b,t); g.gain.exponentialRampToValueAtTime(.0001,t+.6); o.connect(g).connect(efek); o.start(t); o.stop(t+.6); },
    retih(){ if (siap()) for(let k=0;k<16;k++) desis(ctx.currentTime+acak(.4,1.5),.025,5000,3000,.16); },
    set(v){ nyala=v; if(ctx) induk.gain.setTargetAtTime(v?1:0,ctx.currentTime,.08); if(el) el.muted=!v; },
    get nyala(){ return nyala; },
    jeda(v){ if(!ctx) return; v?ctx.suspend():ctx.resume(); if(el) v?el.pause():el.play().catch(()=>{}); } };
})();
document.addEventListener('visibilitychange', () => Suara.jeda(document.hidden));
$('#suara').onclick = () => { const v = !Suara.nyala; Suara.set(v); $('#suara').setAttribute('aria-pressed', v); $('#suara span').textContent = v ? 'Musik nyala' : 'Musik mati'; };

/* =====================================================================
   KEMBANG API
   ===================================================================== */
const cv = $('#kanvas'), c = cv.getContext('2d');
const W_ = {merah:'#ff5436',kuning:'#ffc04a',putih:'#fff3d6',toska:'#4fe0cf',biru:'#5aa9ff',hijau:'#b4ec62',jambu:'#ff8fb0'};
const getar = pola => { if (!tenang) try { navigator.vibrate?.(pola); } catch {} }; // Android; Safari iPhone tidak mendukung
const warna = Object.values(W_);
let W, H, bintang = [], butir = [], roket = [], kilat = [];
function ukur(){
  const d = Math.min(devicePixelRatio||1, 2); W = innerWidth; H = innerHeight;
  cv.width = W*d; cv.height = H*d; c.setTransform(d,0,0,d,0,0);
  bintang = Array.from({length: Math.min(170, W*H/5500|0)}, () => ({x:Math.random()*W,y:Math.random()**1.4*H*.8,r:acak(.4,1.3),f:acak(0,6.3)}));
}
addEventListener('resize', ukur); ukur();

const pendar = {}; // titik bercahaya yang dirender sekali per warna
for (const w of warna) { const k = document.createElement('canvas'); k.width=k.height=32; const x=k.getContext('2d'), g=x.createRadialGradient(16,16,0,16,16,16);
  g.addColorStop(0,'#fff'); g.addColorStop(.18,w); g.addColorStop(.45,w+'44'); g.addColorStop(1,w+'00'); x.fillStyle=g; x.fillRect(0,0,32,32); pendar[w]=k; }

const MAKS = 3200;
function tambah(p){ if (butir.length < MAKS) butir.push(p); }
const skala = () => Math.min(1.25, Math.max(.62, Math.min(W,H)/800));

function bola(x, y, n, v, o) { // arah acak di permukaan bola, supaya terlihat 3 dimensi
  for (let i=0;i<n;i++){ const z=acak(-1,1), a=acak(0,6.283), r=Math.sqrt(1-z*z)*v*acak(.92,1.04);
    tambah({x,y,vx:Math.cos(a)*r,vy:Math.sin(a)*r,u:0,h:acak(.8,1.1)*o.h,s:o.s||9,w:o.w,w2:o.w2,g:o.g??60,d:o.d??1.5,e:o.e||.09,ekor:o.ekor,retih:o.retih}); }
}
const JENIS = {
  peoni(x,y,v){ const w=pilih(warna), k=pilih(warna); bola(x,y,130,v,{w,h:1.7}); bola(x,y,45,v*.45,{w:k,h:1.4}); },
  krisan(x,y,v){ bola(x,y,150,v*1.12,{w:pilih(warna),w2:pilih(warna),h:2.1,e:.2}); },
  willow(x,y,v){ bola(x,y,75,v*.9,{w:W_.kuning,h:3,g:75,d:1.25,ekor:1,s:8}); },
  retih(x,y,v){ bola(x,y,95,v,{w:pilih([W_.putih,W_.toska]),h:1.5,retih:1}); Suara.retih(); },
  cincin(x,y,v){ const w=pilih(warna), m=acak(-.6,.6); for(let i=0;i<60;i++){ const a=i/60*6.283, p=Math.cos(a)*v, q=Math.sin(a)*v*.38;
      tambah({x,y,vx:p*Math.cos(m)-q*Math.sin(m),vy:p*Math.sin(m)+q*Math.cos(m),u:0,h:1.7,s:10,w,g:50,d:1.4,e:.08}); } bola(x,y,60,v*.5,{w:W_.putih,h:1.3}); },
  hati(x,y,v){ const w=pilih([W_.merah,W_.jambu]); for(let i=0;i<90;i++){ const a=i/90*6.283;
      tambah({x,y,vx:16*Math.sin(a)**3*v/16,vy:-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*v/16,u:0,h:2.1,s:11,w,g:30,d:1.6,e:.06}); } }
};
function ledak(x, y, jenis, besar=1) {
  (JENIS[jenis] || JENIS[pilih(Object.keys(JENIS))])(x, y, 390*skala()*besar);
  kilat.push({x,y,u:0}); Suara.ledak(Math.min(1,.55*besar+.15));
}
function luncur(x, y, saatSampai, dari, denyut) {
  const f = saatSampai || (() => ledak(x,y));
  roket.push({x0:dari??x+acak(-60,60), y0:H*.93, x1:x, y1:y, u:0, h:.95, f:() => { f(); if (denyut) getar(denyut); }}); Suara.luncur();
}

/* tulisan dari percikan */
async function tulisLangit(teks, x, y, tahan=3.4, palet=[W_.kuning,W_.putih,W_.merah,W_.toska]) {
  try { await document.fonts.load('700 80px "Sansita Swashed"', teks); } catch {}
  const k = document.createElement('canvas'), q = k.getContext('2d', {willReadFrequently:true});
  let baris = [teks];
  if (teks.length > 8 && teks.includes(' ')) { baris = ['']; for (const w of teks.split(' ')) { const t = baris.at(-1); if (t && (t+' '+w).length > 11) baris.push(w); else baris[baris.length-1] = (t+' '+w).trim(); } }
  const lebar = Math.min(W*.9, 1050); let f = 200;
  q.font = `700 ${f}px "Sansita Swashed",Georgia`;
  f = Math.min(f*lebar/Math.max(...baris.map(b => q.measureText(b).width)), H*.42/baris.length, 230);
  k.width = Math.ceil(lebar)+20; k.height = Math.ceil(f*1.12*baris.length+f*.3);
  q.font = `700 ${f}px "Sansita Swashed",Georgia`; q.textAlign='center'; q.textBaseline='middle';
  baris.forEach((b,i) => q.fillText(b, k.width/2, f*1.12*(i+.5)+f*.15));
  const data = q.getImageData(0,0,k.width,k.height).data; let isi = 0;
  for (let i=3;i<data.length;i+=16) if (data[i]>128) isi++;
  const langkah = Math.max(2.6, Math.sqrt(isi*4/1500)), atas = Math.max(56, Math.min(y-k.height/2, H*.62-k.height));
  for (let b=0;b<k.height;b+=langkah) for (let a=0;a<k.width;a+=langkah)
    if (data[((b|0)*k.width+(a|0))*4+3] > 128)
      butir.push({teks:1,cx:x,cy:y,tx:x-k.width/2+a+acak(-.3,.3)*langkah,ty:atas+b+acak(-.3,.3)*langkah,x,y,vx:0,vy:0,u:-acak(0,.12),h:tahan+acak(.9,2),t:tahan+acak(0,.5),
        w:palet[(a/k.width*palet.length)|0],s:Math.max(5.5,langkah*2),f:acak(0,6.3),g:0,d:0});
  kilat.push({x,y,u:0,b:1.5}); Suara.ledak(1); Suara.retih(); getar([70,50,30,40,20]);
}

let lalu = performance.now(), sumberBara = null;
function gambar(now) {
  const dt = Math.min(.04,(now-lalu)/1000), t = now/1000; lalu = now;
  c.globalCompositeOperation='source-over'; c.clearRect(0,0,W,H);
  c.fillStyle='#f4e4c1';
  for (const b of bintang){ c.globalAlpha=.3+.4*Math.abs(Math.sin(t*.6+b.f)); c.fillRect(b.x,b.y,b.r,b.r); }
  c.globalCompositeOperation='lighter';
  kilat = kilat.filter(k => (k.u+=dt) < .55);
  for (const k of kilat){ const r=Math.max(W,H)*.6, g=c.createRadialGradient(k.x,k.y,0,k.x,k.y,r); g.addColorStop(0,'rgba(255,205,130,.5)'); g.addColorStop(1,'rgba(40,120,130,0)');
    c.globalAlpha=(1-k.u/.55)**2*(tenang?.12:.42)*(k.b||1); c.fillStyle=g; c.fillRect(0,0,W,H); }
  if (sumberBara) { const p = sumberBara(); if (p) for (let i=0;i<4;i++) tambah({x:p.x,y:p.y,vx:acak(-1,1)*(p.v||110),vy:acak(-1,p.turun?2.4:.5)*(p.v||110),u:0,h:acak(.2,.55),s:7,w:pilih([W_.kuning,W_.putih]),g:300,d:1,e:.05}); }

  const tiba = [];
  roket = roket.filter(r => { r.u += dt/r.h; const e = 1-(1-Math.min(1,r.u))**2, x=r.x0+(r.x1-r.x0)*e, y=r.y0+(r.y1-r.y0)*e;
    c.globalAlpha=1; c.drawImage(pendar[W_.kuning],x-9,y-9,18,18);
    for(let i=0;i<2;i++) tambah({x,y,vx:acak(-14,14),vy:acak(20,90),u:0,h:acak(.25,.7),s:5,w:W_.kuning,g:60,d:1,e:.03});
    if (r.u>=1) tiba.push(r.f); return r.u<1; });
  tiba.forEach(f => f());

  const baru = []; let sisa = 0;
  for (const p of butir) {
    p.u += dt; if (p.u >= p.h) { if (p.retih) baru.push(p); continue; }
    butir[sisa++] = p;
    let al = Math.min(1,(1-p.u/p.h)*2.2), s = p.s;
    if (p.teks) {
      if (p.u < p.t) { const e = 1-2**(-9*Math.max(0,p.u)/1.1); p.x=p.cx+(p.tx-p.cx)*e+Math.sin(t*2+p.f)*.6; p.y=p.cy+(p.ty-p.cy)*e; al=.72+.28*Math.sin(t*9+p.f); }
      else { p.vy += 130*dt; p.x += Math.sin(p.f)*22*dt; p.y += p.vy*dt; al=Math.max(0,1-(p.u-p.t)/(p.h-p.t)); }
      c.globalAlpha=al; c.drawImage(pendar[p.w],p.x-s/2,p.y-s/2,s,s); continue;
    }
    const k = Math.exp(-p.d*dt); p.vx*=k; p.vy=p.vy*k+p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt;
    const w = p.w2 && p.u>p.h*.45 ? p.w2 : p.w;
    c.globalAlpha=al*.6; c.strokeStyle=w; c.lineWidth=1.5; c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(p.x-p.vx*p.e,p.y-p.vy*p.e); c.stroke();
    c.globalAlpha=al; c.drawImage(pendar[w],p.x-s/2,p.y-s/2,s,s);
    if (p.ekor && Math.random()<dt*26) baru.push({x:p.x,y:p.y,vx:0,vy:8,u:0,h:acak(.5,1.1),s:4.5,w:p.w,g:18,d:1,e:0});
  }
  butir.length = sisa;
  for (const p of baru) if (p.retih) for(let i=0;i<4;i++) tambah({x:p.x,y:p.y,vx:acak(-90,90),vy:acak(-90,90),u:0,h:acak(.15,.4),s:7,w:W_.putih,g:40,d:2,e:.04}); else tambah(p);
  gambarJari(t); c.globalAlpha=1; requestAnimationFrame(gambar);
}
requestAnimationFrame(gambar);

/* =====================================================================
   ALUR CERITA
   ===================================================================== */
let adegan = 'sumbu', putar = 0, harapanTerkirim = false;
const tunggu = ms => { const r = putar; return new Promise(ok => setTimeout(() => r===putar && ok(), ms)); };
function ke(id) {
  adegan = id; putar++; document.body.dataset.adegan = id;
  document.querySelectorAll('.adegan').forEach(s => { const a = s.id===id; s.classList.toggle('aktif',a); s.inert = !a; if (a) s.scrollTop = 0; });
}
function narasi(t){ const n=$('#narasi'); n.classList.remove('tampil'); if (t) setTimeout(()=>{ n.textContent=t; n.classList.add('tampil'); }, 500); }

// kembang api latar, iramanya mengikuti adegan
(function latar(){
  if (!document.hidden && (adegan==='kartu'||adegan==='tulis'||(adegan==='akhir'&&harapanTerkirim)))
    luncur(acak(.1,.9)*W, (adegan==='akhir' ? acak(.42,.62) : acak(.1,.42))*H);
  setTimeout(latar, (adegan==='akhir'?acak(1500,3200):acak(3200,5600))*(tenang?2:1));
})();

$('#roket').onclick = async () => {
  const s = $('#sumbu'); if (s.classList.contains('menyala')) return;
  Suara.mulai(); $('#suara').hidden = false; $('#suara').setAttribute('aria-pressed', Suara.nyala);
  s.classList.add('menyala'); Suara.sumbu(2.1); getar(15);
  const tali = $('#taliPath'), pj = tali.getTotalLength(), t0 = performance.now(), L = 2100;
  sumberBara = () => { const u = Math.min(1,(performance.now()-t0)/L); tali.style.strokeDashoffset = -u;
    const p = tali.getPointAtLength(pj*u), m = tali.getScreenCTM(); return {x:p.x*m.a+m.e, y:p.y*m.d+m.f}; };
  await tunggu(L);
  const b = $('#badan'), k = b.getBoundingClientRect(), yL = H*.33;
  b.style.setProperty('--naik', `${(yL-(k.top+k.height/2))/$('#tali').getScreenCTM().a}px`);
  s.classList.add('terbang'); Suara.luncur();
  sumberBara = () => { const r = b.getBoundingClientRect(); return {x:r.left+r.width/2, y:r.top+r.height*.75, v:90, turun:1}; };
  await tunggu(930);
  sumberBara = null; ke('tunjuk'); pertunjukan(yL);
};

async function pertunjukan(y) {
  tulisLangit(NAMA, W/2, y, 4.6);
  narasi('Malam ini, langit menulis namamu.');
  await tunggu(6400); narasi('Dan kembang api ini semuanya buat kamu.');
  await tunggu(500);
  const urut = ['krisan','peoni','hati','cincin','retih','willow','willow','krisan','hati'];
  for (let i=0;i<urut.length;i++) { const x = W*[.25,.75,.5,.2,.8,.35,.65,.15,.5][i], yy = H*[.3,.24,.3,.4,.36,.2,.24,.28,.28][i];
    luncur(x, yy, () => ledak(x, yy, urut[i], i===8?1.25:1), undefined, i===8 ? 60 : 22); await tunggu(tenang?1100:[800,650,1100,350,700,350,900,300,300][i]); }
  await tunggu(2300); narasi('Selamat datang di…');
  await tunggu(900); luncur(W/2, H*.33, () => tulisLangit('2027', W/2, H*.33, 3));
  await tunggu(5600); bukaKartu();
}
$('#lewati').onclick = () => bukaKartu();

function bukaKartu() {
  narasi(''); ke('kartu');
  const l = $('#lipat'); l.classList.remove('buka'); $('#muka').inert=false; $('#isi').inert=true;
  $('#giliran').hidden = true; $('.petunjuk').hidden = false; $('#muka').focus({preventScroll:true});
}
$('#muka').onclick = async () => {
  $('#lipat').classList.add('buka'); $('#muka').inert=true; $('#isi').inert=false; $('.petunjuk').hidden=true; $('#isi').scrollTop=0;
  luncur(W*.12,H*.22,()=>ledak(W*.12,H*.22,'hati')); luncur(W*.88,H*.26,()=>ledak(W*.88,H*.26,'willow'));
  $('#giliran').textContent = harapanTerkirim ? 'Kembali ke langit' : 'Sekarang giliranmu';
  await tunggu(1200); $('#isi').focus({preventScroll:true}); await tunggu(1300); $('#giliran').hidden=false;
};
$('#giliran').onclick = () => { if (harapanTerkirim) return ke('akhir'); ke('tulis'); $('#tulis form').classList.remove('gulung'); };

/* ---------- harapan ---------- */
const kolom = $('#harapan');
kolom.oninput = () => { $('#hitung').textContent = `${kolom.value.length}/180`; $('#galat').hidden = true; };

// keyboard HP: ukur layar yang masih terlihat
const vv = window.visualViewport;
function sesuaikan() {
  const st = document.documentElement.style, ketik = document.activeElement === kolom && vv.height < 480;
  st.setProperty('--sisa', vv.height+'px'); st.setProperty('--geser', vv.offsetTop+'px');
  document.body.classList.toggle('mengetik', ketik);
  if (ketik) $('#tulis').scrollTop = 0;
}
if (vv) { vv.addEventListener('resize', sesuaikan); vv.addEventListener('scroll', sesuaikan); }
if (vv) for (const n of ['focus','blur']) kolom.addEventListener(n, () => setTimeout(sesuaikan, 60));

async function kirimHarapan(data) {
  if (!ENDPOINT) { // mode review
    try { const k='harapan-2027', a=JSON.parse(localStorage.getItem(k)||'[]'); a.push(data); localStorage.setItem(k,JSON.stringify(a)); } catch {}
    return;
  }
  const r = await fetch(ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json','X-Requested-With':'XMLHttpRequest'}, body:JSON.stringify({harapan:data.harapan})});
  if (!r.ok) throw new Error(r.status);
}
$('#tulis form').onsubmit = async e => {
  e.preventDefault();
  const teks = kolom.value.trim().replace(/\s+/g,' '), g = $('#galat'), tb = $('#tulis .tombol');
  if (tb.disabled) return;
  if (!teks) { g.textContent='Tulis dulu satu harapan, sependek apa pun.'; g.hidden=false; kolom.focus(); return; }
  tb.disabled = true;
  try { await kirimHarapan({slug, nama:NAMA, harapan:teks, waktu:new Date().toISOString()}); }
  catch { g.textContent='Harapanmu belum terkirim. Cek koneksi, lalu coba lagi.'; g.hidden=false; tb.disabled=false; return; }
  kolom.blur(); $('#tulis form').classList.add('gulung');
  await tunggu(780); tb.disabled = false; terbangkan(teks);
};

async function terbangkan(teks) {
  ke('akhir'); $('#penutup').classList.remove('tampil');
  const el = $('#terbang'); el.textContent=''; el.setAttribute('role','img'); el.setAttribute('aria-label',teks); el.classList.toggle('panjang',teks.length>80);
  const huruf = [];
  teks.split(' ').forEach((k,i) => { if (i) el.append(' '); const w=document.createElement('span'); w.className='kata';
    for (const h of k) { const s=document.createElement('span'); s.className='huruf'; s.textContent=h; s.style.opacity=0; w.append(s); huruf.push(s); } el.append(w); });
  const r = el.getBoundingClientRect(), x=W/2, y=Math.min(H*.42, r.top+r.height/2);
  // semua huruf berkumpul di titik ledakan, lalu menyebar ke tempatnya
  const pos = huruf.map(s => s.getBoundingClientRect());
  huruf.forEach((s,i) => { s.style.transition='none'; s.style.transform=`translate(${x-pos[i].left}px,${y-pos[i].top}px) rotate(${acak(-200,200)}deg) scale(.1)`; });
  await tunggu(250);
  const tiba = new Promise(ok => luncur(x, y, ok, W/2)); const p = putar; await tiba; if (p!==putar) return;
  ledak(x,y,'krisan',1.35); ledak(x,y,'willow',1.1); getar([90,50,40,40,20]);
  huruf.forEach(s => { s.style.transition=''; s.style.transitionDelay=acak(0,.25)+'s'; s.style.transform=''; s.style.opacity=1; });
  await tunggu(2600); harapanTerkirim = true;
  $('#pesanAkhir').textContent = `Harapanmu sudah ada di langit 2027, ${NAMA}. Ketuk langitnya, atau tahan lebih lama untuk ledakan besar.`;
  $('#penutup').classList.add('tampil');
  const a = $('#akhir'); a.classList.toggle('muat', a.scrollHeight <= a.clientHeight+1);
}

// Ketuk langit = satu kembang api. Tahan = percikan mengumpul di ujung jari, lepas = ledakan besar.
const jari = new Map(), PENUH = 1900, MULAI = 220;
const bolehMain = () => adegan==='tunjuk' || (adegan==='akhir' && harapanTerkirim);
addEventListener('pointerdown', e => {
  if (e.target.closest('button') || e.button > 0 || !bolehMain() || jari.size >= 3) return;
  jari.set(e.pointerId, {x:e.clientX, y:e.clientY, t:performance.now(), tahap:0, adegan});
});
addEventListener('pointermove', e => { const j = jari.get(e.pointerId); if (j) { j.x = e.clientX; j.y = e.clientY; } });
function lepas(e) {
  const j = jari.get(e.pointerId); if (!j) return; jari.delete(e.pointerId);
  if (!bolehMain()) return;
  const lama = performance.now()-j.t;
  if (lama < MULAI) { if (roket.length < 9) luncur(j.x, Math.min(j.y, H*.72), null, undefined, 25); return; }
  const k = Math.min(1,(lama-MULAI)/PENUH);
  ledak(j.x, j.y, k>.95 ? 'krisan' : undefined, .7+k*1.1);
  if (k > .45) ledak(j.x, j.y, 'willow', .6+k*.9);
  if (k > .95) { ledak(j.x, j.y, 'hati', 1.15); setTimeout(() => ledak(j.x, j.y, 'retih', 1.5), 380); }
  getar(k > .95 ? [130,40,70,40,40,40,20] : Math.round(30+k*80));
}
addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);
addEventListener('blur', () => jari.clear());
addEventListener('contextmenu', e => { if (bolehMain()) e.preventDefault(); });
function gambarJari(t) {
  for (const j of jari.values()) {
    const l = performance.now()-j.t-MULAI; if (l < 0) continue;
    if (!bolehMain()) { jari.clear(); return; }
    const k = Math.min(1,l/PENUH), r = 34+k*46, tahap = k<1 ? 1+(k*4|0) : 6;
    if (tahap !== j.tahap) { j.tahap = tahap; getar(tahap===6 ? [40,30,40] : 8+tahap*4); }
    c.globalAlpha = .55+.45*k; const s = 40+k*130+Math.sin(t*22)*6*k; c.drawImage(pendar[W_.kuning], j.x-s/2, j.y-s/2, s, s);
    c.globalAlpha = .9; c.strokeStyle = k<1 ? W_.kuning : W_.jambu; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.arc(j.x, j.y, r, -Math.PI/2, -Math.PI/2+k*Math.PI*2); c.stroke();
    if (Math.random() < .5+k*.5) for (let i=0;i<1+k*3;i++) { const a = acak(0,6.283), v = acak(60,130+k*190);
      tambah({x:j.x+Math.cos(a)*r*.4,y:j.y+Math.sin(a)*r*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,u:0,h:acak(.25,.6),s:7,w:pilih([W_.kuning,W_.putih,W_.jambu]),g:120,d:2,e:.05}); }
  }
}
$('#bacaLagi').onclick = () => bukaKartu();
$('#ulang').onclick = () => { harapanTerkirim=false; kolom.value=''; kolom.oninput(); $('#sumbu').classList.remove('menyala','terbang'); $('#taliPath').style.strokeDashoffset=0; ke('sumbu'); };

/* ---------- hitung mundur, bila dibuka sebelum tengah malam ---------- */
const TAHUN_BARU = new Date(2027,0,1).getTime(); let sebelum = Date.now() < TAHUN_BARU;
const satuan = ['hari','jam','menit','detik'].map(n => { // angka besar di layar pertama
  const s = document.createElement('span'), b = document.createElement('b'), k = document.createElement('small');
  k.textContent = n; s.append(b, k); $('#angka').append(s); return {s, b};
});
function sudahTiba() { $('#angka').hidden = true; $('#menuju').classList.add('tiba'); $('#menujuKet').textContent = 'Selamat Tahun Baru 2027'; }
function detak() {
  if (!sebelum) return;
  const d = Math.ceil((TAHUN_BARU-Date.now())/1000), m = $('#mundur'); m.hidden = false;
  if (d > 0) [d/86400, d/3600%24, d/60%60, d%60].forEach((v,i) => { satuan[i].b.textContent = String(v|0).padStart(2,'0'); satuan[i].s.hidden = i===0 && d < 86400; });
  if (d > 0) { const j=d/3600|0, dd=v=>String(v).padStart(2,'0'); m.textContent = `2027 tiba dalam ${j>=48 ? (j/24|0)+' hari' : `${dd(j)}:${dd((d/60|0)%60)}:${dd(d%60)}`}`; return; }
  sebelum = false; sudahTiba(); m.textContent = `Selamat tahun baru, ${NAMA}!`;
  if (adegan==='akhir' && harapanTerkirim) { luncur(W/2,H*.3,()=>tulisLangit('2027',W/2,H*.3,4));
    for (let i=0;i<14;i++) setTimeout(()=>luncur(acak(.08,.92)*W,acak(.1,.45)*H), 1200+i*420); }
  if (adegan==='sumbu') for (let i=0;i<10;i++) setTimeout(()=>luncur(acak(.08,.92)*W,acak(.08,.4)*H), i*380);
}
if (sebelum) { detak(); setInterval(detak, 250); } else sudahTiba();
