# Product Requirements — OJIC Landing Page

## Ringkasan

OJIC adalah Osaka Japan Indonesia Community: komunitas yang berakar di Osaka dan mempertemukan orang Jepang, orang Indonesia di Osaka, serta siapa pun yang tertarik pada hubungan Jepang–Indonesia. Landing page menjadi company profile satu halaman untuk memperkenalkan komunitas dan mengarahkan pengunjung ke informasi aktivitas.

## Sasaran pengguna

- Orang Indonesia yang tinggal atau berkunjung ke Osaka.
- Warga Jepang yang tertarik pada bahasa, budaya, atau masyarakat Indonesia.
- Teman dari kawasan Asia Tenggara dan wilayah lain yang tertarik pada komunitas lokal di Kansai.
- Calon anggota, relawan, pengurus, organisasi, dan mitra komunitas.

## Tujuan

1. Memperkenalkan OJIC sebagai komunitas lokal yang berakar di Osaka dan Kansai.
2. Menunjukkan manfaat, aktivitas, serta suasana pertemanan lintas budaya.
3. Menyediakan informasi dalam bahasa Inggris (default), Indonesia, dan Jepang.
4. Menyediakan CTA menuju bagian komunitas tanpa menambahkan halaman lain pada MVP.

## Ruang lingkup MVP

### Termasuk

- Landing page responsif dengan hero, about, statistik, benefit, galeri, news, event, pengurus, partner/mitra, testimoni, FAQ, CTA, dan footer.
- Bahasa Inggris sebagai default, dengan pilihan bahasa Indonesia dan Jepang. Konten tiap bahasa disimpan dalam berkas terpisah.
- Dukungan light/dark mode memakai `ThemeContext` yang tersedia.
- Navbar melayang; menu bernavigasi ke anchor section pada halaman yang sama.
- Hero interaktif dengan tiga pilihan pengalaman (bahasa, kuliner, atau jelajah lokal) yang mengganti foto, deskripsi, dan CTA tanpa autoplay.
- Judul section muncul saat discroll; card memiliki animasi masuk dan hover.
- Smooth anchor scroll native CSS dan penekanan kata pada judul tanpa animasi Rough Notation.
- Konten statis/dummy yang mudah diganti dengan data/API pada iterasi berikutnya.

### Tidak termasuk

- Registrasi/login anggota, formulir pendaftaran, CMS, atau API.
- Halaman detail news/event, dashboard pengurus, dan sistem role.
- Pengiriman RSVP, newsletter, analitik, atau integrasi media sosial.
- Data komunitas nyata; angka, berita, acara, nama, mitra, dan testimoni merupakan contoh.

## Persyaratan fungsional

- `LanguageProvider` membungkus seluruh aplikasi Inertia; bahasa awal adalah `en`, pilihan terakhir dapat disimpan di browser, dan atribut `lang` dokumen mengikuti pilihan.
- Pemilih bahasa menyediakan `EN`, `ID`, dan `日本語`.
- Setiap menu navbar dan CTA tetap berada di halaman utama.
- Pilihan pengalaman hero dapat dioperasikan dengan keyboard, menunjukkan status aktif, dan mengumumkan perubahan konten yang dipilih.
- FAQ menggunakan disclosure native yang dapat dioperasikan dengan keyboard.
- Perubahan visual hero dan animasi non-esensial menghormati preferensi reduced motion; hero tidak berpindah otomatis.
- Tema mengikuti kelas `dark` dari provider existing dan seluruh surface landing page menyesuaikan.

## Persyaratan non-fungsional

- Layout tetap dapat digunakan pada viewport mobile, tablet, dan desktop.
- Tipografi dan media hero diskalakan agar konten awal lebih ringkas di layar ponsel dan laptop tanpa memotong teks atau kontrol.
- Konten utama terbaca tanpa menjalankan animasi.
- Gunakan landmark dan heading semantik, alt text untuk foto bermakna, label kontrol, focus-visible, dan kontras yang memadai.
- Animasi mengutamakan `transform`/`opacity`; preferensi `prefers-reduced-motion` dihormati, termasuk smooth scrolling.
- Zen Kaku Gothic New memiliki cakupan Jepang dan Latin serta fallback font sistem.
- Foto remote hanya untuk konten contoh dan dapat diganti dengan aset komunitas.

## Indikator keberhasilan

- Semua section MVP tersedia dan dapat dicapai melalui navbar/anchor.
- Pengunjung dapat mengganti ketiga bahasa dan konten halaman ikut berganti.
- Dark mode mengubah latar, teks, garis, dan surface tanpa menghilangkan keterbacaan.
- Build Vite berhasil.
- Pada reduced motion, konten tetap tampil dan animasi dekoratif tidak berjalan.

## Catatan rilis berikutnya

- Ganti data dummy dengan sumber data resmi.
- Tentukan tujuan CTA dan sambungkan ke form/kanal pendaftaran yang benar.
- Pastikan foto, nama, logo, dan testimoni yang digunakan memiliki persetujuan serta lisensi yang sesuai.
