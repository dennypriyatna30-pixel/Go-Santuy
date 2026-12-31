/* Dipakai kedua halaman: simpanan, ikon, tema, kartu game */
const simpan={baca(k,d){try{return JSON.parse(localStorage.getItem('dd.'+k))??d}catch{return d}},tulis(k,v){try{localStorage.setItem('dd.'+k,JSON.stringify(v))}catch{}}};
const IKON={cari:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',hati:'<path d="M12 20S4 15 4 9a4.200 4.200 0 0 1 8-2 4.200 4.200 0 0 1 8 2c0 6-8 11-8 11z"/>',main:'<path d="M7 4.500v15l12.500-7.500z"/>',kiri:'<path d="m14.500 5-7 7 7 7"/>',kanan:'<path d="m9.500 5 7 7-7 7"/>',
acak:'<path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3"/>',tema:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',ulang:'<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>',penuh:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',bagi:'<path d="M12 15V3.500M8 7l4-3.500L16 7M5 12v8h14v-8"/>',tanya:'<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 18v.01"/>',tutup:'<path d="m6 6 12 12M18 6 6 18"/>'};
const ikon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IKON[n]}</svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ikon(e.dataset.i)));
const game=id=>GAMES.find(g=>g.id===id),alamat=g=>'main.html?g='+g.id,sampul=g=>`aset/sampul/${g.id}.webp`;
const favorit=()=>simpan.baca('favorit',[]).filter(game);
const suka=id=>{const f=favorit(),ada=f.includes(id);simpan.tulis('favorit',ada?f.filter(x=>x!==id):[id,...f]);return!ada};
/* skor tertinggi dibaca langsung dari simpanan milik gamenya */
function rekor(g){if(!g.rekor)return 0;const[k,p]=g.rekor.split('.');try{const v=JSON.parse(localStorage.getItem(k));return Math.floor(p?v?.[p]:v)||0}catch{return 0}}
const angka=n=>n.toLocaleString('id-ID');
const kartu=g=>{const r=rekor(g),f=favorit().includes(g.id);return`<article class="kartu"><a href="${alamat(g)}"><span class="g"><img src="${sampul(g)}" alt="" width="960" height="540" loading="lazy"></span><h3>${g.nama}</h3><p>${g.ringkas}</p>${r?`<span class="rek">Rekormu: ${angka(r)}</span>`:''}</a><button class="suka" data-suka="${g.id}" aria-pressed="${f}" aria-label="Favoritkan ${g.nama}">${ikon('hati')}</button></article>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-suka]');if(!b)return;const on=suka(b.dataset.suka);b.setAttribute('aria-pressed',on);document.dispatchEvent(new Event('favorit'))});
document.querySelector('#tema')?.addEventListener('click',()=>{const t=document.documentElement.dataset.tema==='gelap'?'terang':'gelap';document.documentElement.dataset.tema=t;simpan.tulis('tema',t)});
