# Go-Santuy

Situs game web gratis (nama tampilan: Dingdong). Semua file statis, jadi bisa langsung jalan di GitHub Pages tanpa proses build.

## Mengaktifkan situs

1. Pastikan repository berstatus **Public** (syarat GitHub Pages di paket gratis).
2. Buka **Settings > Pages**.
3. Di **Build and deployment**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`. Klik **Save**.
4. Tunggu beberapa menit. Alamatnya `https://dennypriyatna30-pixel.github.io/Go-Santuy/`.

## Menambah game

1. Simpan game sebagai satu file HTML di `games/`, misalnya `games/ular.html`.
2. Simpan sampul 960x540 di `aset/sampul/ular.webp`.
3. Tambahkan satu blok dengan `id:'ular'` di `games.js`. Penjelasan tiap isian ada di bagian atas file itu.

## Isi folder

- `index.html`, `beranda.js`: beranda, pencarian, kategori
- `main.html`, `main.js`: halaman bermain
- `umum.js`, `gaya.css`: bagian yang dipakai bersama
- `games.js`: daftar game

Game 3D memuat Three.js dari cdnjs dan jsDelivr, jadi butuh internet.
