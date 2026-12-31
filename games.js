/* DAFTAR GAME
   Untuk menambah game: simpan file HTML-nya di folder games/, sampul 960x540 di
   aset/sampul/, lalu tambahkan satu blok di bawah ini. Urutan di sini = urutan di situs.
   id       nama file tanpa .html (dipakai juga untuk nama file sampul .webp)
   kategori boleh lebih dari satu: 'terbang', 'aksi', 'cerita', 'berdua'
   unggulan true = ikut tampil di layar besar beranda
   rekor    (opsional) kunci localStorage tempat game menyimpan skor tertinggi */
window.GAMES=[
{id:'elang-samudra',nama:'Elang Samudra',ringkas:'Terbangkan pesawat tua Kakek dan antar surat yang belum sampai.',kategori:['terbang','cerita'],unggulan:true,berat:true,
 tombol:[['W A S D','Kemudi'],['Shift','Dorong'],['C','Pelan'],['Spasi','Tembak'],['F','Jatuhkan surat'],['Q / E','Berguling']],sentuh:'Geser jempol di kiri untuk kemudi, tombol aksi ada di kanan.'},
{id:'elang-tempur',nama:'Elang Tempur',ringkas:'Duel jet tempur 3D di atas gugusan pulau vulkanik.',kategori:['terbang','aksi'],unggulan:true,berat:true,
 tombol:[['Mouse / W A S D','Mengarahkan'],['Klik / Spasi','Kanon'],['Klik kanan / F','Rudal'],['X','Flare'],['Shift','Boost'],['C','Rem'],['T','Ganti target'],['P','Jeda']],sentuh:'Geser jempol kiri untuk mengarahkan, tahan tombol di kanan untuk menembak.'},
{id:'neon-brawl',nama:'Neon Brawl',ringkas:'Adu pukul di kota neon, lawan CPU atau teman sebelahmu.',kategori:['aksi','berdua'],unggulan:true,mendatar:true,
 tombol:[['1 / 2','Pilih jumlah pemain di menu'],['A D','Pemain 1: jalan'],['W / S','Pemain 1: lompat / jongkok'],['J K L','Pemain 1: pukul, tendang, spesial'],['Panah','Pemain 2: gerak'],[', . /','Pemain 2: pukul, tendang, spesial']],sentuh:'Tombol muncul di layar. Main berdua butuh keyboard.'},
{id:'rebutan-busway',nama:'Rebutan Busway',ringkas:'Sikut kerumunan dan masuk bus sebelum kursinya habis.',kategori:['aksi'],unggulan:true,
 tombol:[['W A S D / panah','Gerak'],['Spasi','Sikut']],sentuh:'Seret layar untuk bergerak, ketuk tombol Sikut untuk menerobos.'},
{id:'sky-flyer-3d',nama:'Sky Flyer 3D',ringkas:'Kejar cincin emas di atas laut senja, hindari batu lava.',kategori:['terbang'],unggulan:true,
 tombol:[['W A S D / panah','Arahkan pesawat'],['Mouse','Tahan dan geser']],sentuh:'Geser jari, pesawat mengikuti.'},
{id:'pink-roadster',nama:'Pink Roadster',ringkas:'Mobil terbang serba pink. Kumpulkan permata, buka warna baru.',kategori:['terbang'],unggulan:true,rekor:'prsd.best',
 tombol:[['Spasi / panah atas','Tahan untuk naik, lepas untuk turun'],['P','Jeda']],sentuh:'Tahan layar untuk naik, lepas untuk turun.'},
{id:'heli-pemadam-hutan',nama:'Heli Pemadam Hutan',ringkas:'Isi air di danau, lalu padamkan api sebelum menyebar.',kategori:['terbang'],rekor:'heliApiBest',
 tombol:[['W / panah atas / Spasi','Terbang naik'],['J / X / panah bawah','Siram air']],sentuh:'Tahan sisi kiri untuk naik, sisi kanan untuk menyiram.'},
{id:'heli-rush',nama:'Heli Rush',ringkas:'Terbang sejauh mungkin di gua sempit penuh rudal.',kategori:['terbang','aksi'],rekor:'heliBest',mendatar:true,
 tombol:[['Spasi / W / panah atas','Tahan untuk naik, lepas untuk turun'],['M','Bisukan suara']],sentuh:'Tahan layar untuk naik, lepas untuk turun.'},
{id:'karir-kantoran',nama:'Karir Kantoran',ringkas:'Dari nganggur sampai jadi bos. Atur energi, stres, dan uang.',kategori:['cerita'],
 tombol:[['Klik','Pilih aksi harian']],sentuh:'Ketuk aksi yang kamu mau. Progres tersimpan otomatis.'},
{id:'rebutan-busway-3d',nama:'Rebutan Busway 3D',ringkas:'Versi kamera dekat: dorong, terobos, rebut kursi.',kategori:['aksi'],
 tombol:[['W A S D / panah','Gerak'],['Spasi','Dorong']],sentuh:'Joystick di kiri, tombol Dorong di kanan.'}
];
