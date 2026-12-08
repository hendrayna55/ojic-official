# Osaka Community --- Sistem Desain

## 1. Gambaran Umum

Dokumen ini mendefinisikan palet warna dan panduan penggunaan warna
untuk situs web komunitas Osaka, berdasarkan logo komunitas yang
diberikan.

Palet ini terinspirasi oleh merah Jepang, krem hangat, merah muda
lembut, marun, dan nuansa abu-abu netral. Nilai HEX merupakan perkiraan
hasil analisis warna dari gambar logo berukuran 150 × 150 piksel.
Kompresi gambar dan efek anti-aliasing dapat menyebabkan sedikit
perbedaan dari warna karya desain aslinya.

## 2. Palet Warna Utama

  -----------------------------------------------------------------------
  Nama Warna        HEX               RGB               Penggunaan yang
                                                        Disarankan
  ----------------- ----------------- ----------------- -----------------
  Merah Jepang      `#CD321C`         `205, 50, 28`     Warna identitas
                                                        utama, tombol
                                                        CTA, aksen yang
                                                        menonjol

  Krem Hangat       `#FCF3EA`         `252, 243, 234`   Latar belakang
                                                        halaman utama dan
                                                        bagian hero

  Merah Muda Lembut `#F3D6D0`         `243, 214, 208`   Latar bagian yang
                                                        lembut dan area
                                                        sorotan halus

  Merah Bata        `#A7382F`         `167, 56, 47`     Kondisi hover dan
                                                        aksen merah
                                                        sekunder

  Putih Gading      `#FDFCFA`         `253, 252, 250`   Kartu, navbar,
                                                        dan permukaan
                                                        terang

  Abu-abu Arang     `#4D4848`         `77, 72, 72`      Teks isi dan
                                                        garis tepi netral
  -----------------------------------------------------------------------

## 3. Warna Pendukung

  -----------------------------------------------------------------------
  Nama Warna        HEX               RGB               Penggunaan yang
                                                        Disarankan
  ----------------- ----------------- ----------------- -----------------
  Abu-abu Redup     `#837F7D`         `131, 127, 125`   Teks sekunder dan
                                                        label pendukung

  Abu-abu Krem      `#B7B1AE`         `183, 177, 174`   Border dan garis
                                                        pemisah

  Terakota Redup    `#BD6F63`         `189, 111, 99`    Detail aksen dan
                                                        elemen dekoratif

  Terakota Muda     `#EAA99C`         `234, 169, 156`   Aksen dekoratif
                                                        yang lembut

  Marun Gelap       `#6B221C`         `107, 34, 28`     Heading dan teks
                                                        dengan penekanan
                                                        tinggi

  Garis Tepi Gelap  `#221E1A`         `34, 30, 26`      Latar footer dan
                                                        garis tepi gelap
  -----------------------------------------------------------------------

## 4. Pemetaan Warna untuk Elemen UI

  Elemen UI              Token Warna               HEX
  ---------------------- ------------------------- -----------
  Latar belakang utama   `--color-background`      `#FCF3EA`
  Navbar                 `--color-surface`         `#FDFCFA`
  Bagian hero            `--color-background`      `#FCF3EA`
  Tombol utama           `--color-primary`         `#CD321C`
  Hover tombol utama     `--color-primary-hover`   `#A7382F`
  Heading                `--color-heading`         `#6B221C`
  Teks isi               `--color-text`            `#4D4848`
  Teks sekunder          `--color-muted`           `#837F7D`
  Latar kartu            `--color-surface`         `#FDFCFA`
  Bagian alternatif      `--color-secondary`       `#F3D6D0`
  Border                 `--color-border`          `#B7B1AE`
  Latar footer           `--color-footer`          `#221E1A`
  Teks footer            `--color-footer-text`     `#FCF3EA`

## 5. CSS Custom Properties

Tambahkan variabel berikut ke stylesheet global proyek, misalnya
`resources/css/app.css`.

``` css
:root {
    /* Warna utama */
    --color-primary: #CD321C;
    --color-primary-hover: #A7382F;

    /* Warna sekunder dan aksen */
    --color-secondary: #F3D6D0;
    --color-accent: #BD6F63;
    --color-accent-light: #EAA99C;

    /* Latar belakang dan permukaan */
    --color-background: #FCF3EA;
    --color-surface: #FDFCFA;

    /* Tipografi */
    --color-heading: #6B221C;
    --color-text: #4D4848;
    --color-muted: #837F7D;

    /* Garis tepi */
    --color-border: #B7B1AE;

    /* Footer dan permukaan gelap */
    --color-footer: #221E1A;
    --color-footer-text: #FCF3EA;

    /* Warna netral tambahan */
    --color-neutral-outline: #4D4848;
    --color-dark-outline: #221E1A;
    --color-gray-beige: #B7B1AE;
}
```

## 6. Panduan Penggunaan pada UI

### Tombol

-   CTA utama: gunakan Merah Jepang (`#CD321C`) dengan teks Putih Gading
    (`#FDFCFA`).
-   Kondisi hover: gunakan Merah Bata (`#A7382F`).
-   CTA sekunder: gunakan Merah Muda Lembut (`#F3D6D0`) dengan teks
    Marun Gelap (`#6B221C`).

### Tipografi

-   Heading: Marun Gelap (`#6B221C`).
-   Teks isi: Abu-abu Arang (`#4D4848`).
-   Teks sekunder atau bantuan: Abu-abu Redup (`#837F7D`).

### Permukaan

-   Latar halaman utama: Krem Hangat (`#FCF3EA`).
-   Kartu dan navbar: Putih Gading (`#FDFCFA`).
-   Bagian konten alternatif: Merah Muda Lembut (`#F3D6D0`).
-   Footer: Garis Tepi Gelap (`#221E1A`) dengan teks Krem Hangat
    (`#FCF3EA`).

### Border dan aksen

-   Gunakan Abu-abu Krem (`#B7B1AE`) untuk border dan garis pemisah yang
    halus.
-   Gunakan Terakota Redup (`#BD6F63`) dan Terakota Muda (`#EAA99C`)
    secara terbatas untuk aksen dekoratif.

## 7. Arah Desain

-   Pertahankan Merah Jepang sebagai aksen identitas yang mudah
    dikenali.
-   Gunakan warna krem dan putih gading untuk menciptakan tampilan yang
    hangat dan ramah.
-   Gunakan marun untuk heading dan teks dengan penekanan tinggi.
-   Gunakan warna abu-abu untuk informasi pendukung, border, dan elemen
    netral.
-   Jangan menggunakan semua warna dengan intensitas yang sama.
    Prioritaskan merah utama, latar krem, permukaan putih gading, dan
    teks gelap.

## 8. Catatan Aksesibilitas

Warna-warna ini merupakan rekomendasi berdasarkan analisis visual logo.
Sebelum digunakan pada produksi, periksa rasio kontras teks terhadap
latar belakang---terutama untuk teks redup, aksen terakota, serta teks
di atas latar merah atau merah muda. Utamakan teks gelap pada permukaan
terang dan teks terang pada footer gelap.
