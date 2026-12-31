const $=s=>document.querySelector(s),g=game(new URLSearchParams(location.search).get('g'));
if(!g)location.replace('./');else{
document.title=g.nama+' | Go Santuy';$('#nama').textContent=g.nama;
simpan.tulis('riwayat',[g.id,...simpan.baca('riwayat',[]).filter(x=>x!==g.id)].slice(0,8));
const P=$('#pentas'),info=t=>{const e=$('#info');e.textContent=t;e.classList.add('on');clearTimeout(info.t);info.t=setTimeout(()=>e.classList.remove('on'),2200)};
let F;function muat(){F?.remove();$('#muat').classList.remove('selesai');$('#mteks').textContent=g.berat?'Memuat dunia 3D, tunggu sebentar':'Memuat game';F=document.createElement('iframe');F.title=g.nama;F.allow='fullscreen; autoplay; gamepad';F.onload=()=>{$('#muat').classList.add('selesai');F.focus({preventScroll:true})};F.src=`games/${g.id}.html`;P.prepend(F)}
muat();$('#ulang').onclick=muat;
/* layar penuh; iPhone tidak mendukung API-nya, jadi pakai tampilan memenuhi layar */
const semu=v=>{P.classList.toggle('penuh',v);document.body.style.overflow=v?'hidden':'';F.focus({preventScroll:true})};
$('#penuh').onclick=async()=>{try{if(!P.requestFullscreen)throw 0;await P.requestFullscreen();F.focus()}catch{semu(true)}};$('#keluar').onclick=()=>semu(false);
const S=$('#suka');S.setAttribute('aria-pressed',favorit().includes(g.id));S.onclick=()=>{const on=suka(g.id);S.setAttribute('aria-pressed',on);info(on?'Masuk ke favorit':'Dihapus dari favorit')};
$('#bagi').onclick=async()=>{const d={title:g.nama,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);info('Tautan disalin')}}catch(e){if(e.name!=='AbortError')info('Salin tautan dari bilah alamat')}};
$('#tanya').onclick=()=>$('#cara').scrollIntoView({block:'start'});
$('#tombol').innerHTML=g.tombol.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');$('#sentuh').textContent=g.sentuh;
$('#cat').textContent=g.mendatar?'Putar HP ke posisi mendatar supaya layarnya lebih besar.':g.berat?'Game 3D ini cukup berat. Di HP lama mungkin terasa lambat.':'';
const mirip=x=>x.kategori.filter(k=>g.kategori.includes(k)).length;$('#lain').innerHTML=GAMES.filter(x=>x!==g).sort((a,b)=>mirip(b)-mirip(a)).slice(0,4).map(kartu).join('')}
