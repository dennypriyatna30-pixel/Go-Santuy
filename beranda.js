const $=s=>document.querySelector(s),U=GAMES.filter(g=>g.unggulan);let u=0,kat='semua';
/* layar besar */
$('#layar').innerHTML=U.map((g,i)=>`<img src="${sampul(g)}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}>`).join('');
function tampil(n){u=(n+U.length)%U.length;const g=U[u];$('#unama').textContent=g.nama;$('#uringkas').textContent=g.ringkas;$('#umain').href=$('#layar').href=alamat(g);$('#umain').setAttribute('aria-label','Main '+g.nama);[...$('#layar').children].forEach((x,i)=>x.classList.toggle('on',i===u))}
tampil(0);$('#prev').onclick=()=>tampil(u-1);$('#next').onclick=()=>tampil(u+1);
$('#acak').onclick=()=>{location.href=alamat(GAMES[Math.random()*GAMES.length|0])};
$('#mesin').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')tampil(u-1);if(e.key==='ArrowRight')tampil(u+1)});
{let x=null,geser=false;const L=$('#layar');L.addEventListener('touchstart',e=>{x=e.touches[0].clientX;geser=false},{passive:true});L.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45){geser=true;tampil(u+(d<0?1:-1))}});L.addEventListener('click',e=>{if(geser){e.preventDefault();geser=false}})}
/* daftar */
const KAT=[['semua','Semua','pth'],['terbang','Terbang','bir'],['aksi','Aksi','mer'],['cerita','Cerita','kng'],['berdua','Berdua','hij'],['favorit','Favorit','mer']];
$('#saring').innerHTML=KAT.map(([k,n,w])=>`<button data-k="${k}">${k==='favorit'?ikon('hati'):`<span class="arc ${w}"></span>`}${n}</button>`).join('');
function gambar(){const q=$('#cari').value.trim().toLowerCase(),f=favorit();
 const L=GAMES.filter(g=>(kat==='semua'||(kat==='favorit'?f.includes(g.id):g.kategori.includes(kat)))&&(!q||(g.nama+' '+g.ringkas+' '+g.kategori.join(' ')).toLowerCase().includes(q)));
 $('#rak').innerHTML=L.map(kartu).join('');$('#kosong').hidden=L.length>0;$('#kteks').textContent=q?'Tidak ada game yang cocok dengan pencarianmu.':'Belum ada favorit. Ketuk ikon hati di game yang kamu suka.';
 document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kat))}
$('#saring').onclick=e=>{const b=e.target.closest('[data-k]');if(b){kat=b.dataset.k;gambar()}};
let tadi='';$('#cari').oninput=e=>{const v=e.target.value.trim();if(v&&!tadi){kat='semua';$('#semua').scrollIntoView({block:'start'})}tadi=v;gambar()};
$('#reset').onclick=()=>{kat='semua';tadi=$('#cari').value='';gambar()};
document.addEventListener('favorit',()=>{if(kat==='favorit')gambar()});
/* dipanggil lagi saat kembali dari game supaya rekor dan riwayat ikut baru */
function riwayat(){const r=simpan.baca('riwayat',[]).map(game).filter(Boolean).slice(0,5);$('#blanjut').hidden=!r.length;$('#lanjut').innerHTML=r.map(g=>`<a href="${alamat(g)}"><img src="${sampul(g)}" alt="">${g.nama}</a>`).join('')}
addEventListener('pageshow',()=>{riwayat();gambar()});
