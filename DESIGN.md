# Design System — Osaka Japan Indonesia Community (OJIC)

**Version:** 2.0  
**Project:** OJIC Landing Page  
**Design Direction:** Edo-Inspired Japanese Editorial × Southeast Asian Cultural Community  
**Framework:** React + Inertia.js + Tailwind CSS  
**Primary Audience:** Japanese people, Indonesian people, and Southeast Asian communities in Osaka  
**Default Language:** English  
**Supported Languages:** Japanese (日本語), Indonesian (Bahasa Indonesia), English

---

# 1. Design Philosophy

## 1.1. Core Concept

Osaka Japan Indonesia Community (OJIC) adalah komunitas lintas budaya yang mempertemukan masyarakat Jepang, Indonesia, dan Asia Tenggara di Osaka.

Website OJIC harus merepresentasikan semangat kebersamaan, pertukaran budaya, keramahan, dan keterhubungan antarbangsa.

Identitas visual website mengambil inspirasi dari estetika Jepang pada periode Edo (江戸時代), yang dipadukan dengan pendekatan editorial modern dan elemen visual yang mencerminkan keberagaman Asia Tenggara.

Konsep desain utama:

**「和」 — Wa (Harmony)**

Harmoni bukan hanya tentang estetika, tetapi juga tentang hubungan manusia, keberagaman budaya, dan kehidupan bersama.

Website harus terasa:
- Elegant, tetapi tidak kaku.
- Japanese, tetapi tidak eksklusif untuk orang Jepang.
- Cultural, tetapi tidak terlihat seperti museum.
- Modern, tetapi tidak kehilangan karakter tradisional.
- Welcoming, accessible, dan community-oriented.
- Profesional, tetapi tetap memiliki kehangatan sosial.

## 1.2. Visual Direction

Gunakan pendekatan:

**Edo-Inspired Modern Japanese Editorial**

Referensi visual utama:

- Ukiyo-e (浮世絵): ilustrasi, komposisi, dan karakter visual Jepang klasik.
- Washi (和紙): tekstur kertas tradisional yang lembut.
- Edo typography: serif Jepang dengan karakter elegan.
- Japanese crest / mon (紋): bentuk emblem dan identitas komunitas.
- Japanese geometric patterns: pola tradisional sebagai aksen.
- Modern editorial layout: grid, whitespace, dan komposisi asimetris.
- Cultural photography: foto kegiatan komunitas, Osaka, interaksi sosial, dan pertukaran budaya.

### Visual Keywords

`Japanese Heritage` · `Edo Aesthetic` · `Washi Texture` · `Cultural Harmony` · `Editorial Design` · `Community` · `Warmth` · `Minimalism` · `Southeast Asian Diversity`

## 1.3. Design Principles

### A. Cultural Authenticity

Gunakan elemen visual Jepang dengan konteks yang tepat.

Hindari penggunaan simbol Jepang secara berlebihan, terutama dekorasi yang tidak memiliki fungsi visual.

### B. Inclusive Identity

OJIC bukan hanya komunitas Indonesia–Jepang, tetapi juga ruang terbuka untuk masyarakat Asia Tenggara.

Identitas visual harus mengundang, bukan membatasi.

### C. Visual Hierarchy

Setiap section memiliki struktur yang jelas.

Pengunjung harus dapat memahami:
1. Apa itu OJIC.
2. Siapa yang dapat bergabung.
3. Apa yang dilakukan komunitas.
4. Bagaimana cara berpartisipasi.

### D. Timeless Design

Hindari tren visual yang terlalu cepat usang seperti:
- Glassmorphism berlebihan.
- Neon gradients.
- Excessive rounded cards.
- Terlalu banyak animasi.
- Dekorasi 3D yang tidak relevan.

### E. Functional Beauty

Elemen dekoratif harus memperkuat identitas visual tanpa mengganggu keterbacaan dan usability.

---

# 2. Brand Identity

## 2.1. Brand Personality

| Attribute | Description |
|---|---|
| Welcoming | Ramah kepada seluruh masyarakat |
| Elegant | Memiliki estetika Jepang klasik |
| Cultural | Menjunjung pertukaran budaya |
| Modern | Relevan dengan kehidupan masa kini |
| Community-driven | Berorientasi pada hubungan manusia |
| Inclusive | Terbuka untuk berbagai latar belakang |
| Trustworthy | Profesional dan dapat dipercaya |

## 2.2. Brand Messaging

Pesan utama website:

**Connecting Japan, Indonesia, and Southeast Asia through Community and Culture.**

Alternatif headline:

- Bridging Cultures, Building Connections.
- A Community Beyond Borders.
- Connecting People, Cultures, and Osaka.
- 多文化をつなぎ、人と人を結ぶ。
- 文化を越えて、人と人をつなぐ。

Gunakan bahasa yang universal, mudah dipahami, dan tidak terlalu formal.

## 2.3. Logo Usage

Logo OJIC merupakan elemen identitas utama.

Aturan:
- Gunakan logo asli tanpa mengubah proporsi.
- Jangan mengubah warna logo secara sembarangan.
- Gunakan versi full-color pada background krem.
- Gunakan versi monokrom jika diperlukan pada background gelap.
- Pertahankan clear space minimal sebesar 25% dari diameter emblem.
- Jangan menambahkan shadow berlebihan.
- Hindari penggunaan logo berulang sebagai dekorasi utama.

Elemen emblem seperti cincin ganda, pita, dan bentuk lencana dapat digunakan sebagai aksen visual pada Hero, About, atau Footer.

---

# 3. Design System

## 3.1. Color Palette

Palet warna diperkirakan dari logo komunitas beresolusi 150 × 150 px. Nilai warna harus disesuaikan jika tersedia logo vektor atau panduan warna resmi.

### Primary Colors

| Token | Hex | Usage |
|---|---|---|
| `brand-50` | `#FDF3F1` | Background merah sangat lembut |
| `brand-100` | `#FBE3DF` | Soft highlight |
| `brand-500` | `#E2462D` | Accent red |
| `brand-600` | `#D23118` | Primary brand |
| `brand-700` | `#AE2A19` | Active states |
| `brand-800` | `#8B2A23` | Dark red, headings |
| `brand-950` | `#3F100D` | Primary text, dark emphasis |

### Secondary Colors

| Token | Hex | Usage |
|---|---|---|
| `blush-200` | `#F2D4CF` | Soft highlight |
| `blush-300` | `#E6B8B1` | Borders, decorative elements |

### Neutral Colors

| Token | Hex | Usage |
|---|---|---|
| `cream-50` | `#FFFEFA` | Card, navbar, input |
| `cream-100` | `#FEF4EA` | Main page background |

### Additional Edo-Inspired Colors

Warna tambahan berikut dapat digunakan secara terbatas untuk memperkuat nuansa Edo. Warna ini bukan pengganti identitas merah OJIC.

| Token | Hex | Usage |
|---|---|---|
| `indigo-900` | `#24364B` | Ukiyo-e-inspired accents |
| `matcha-800` | `#566B4F` | Nature and cultural sections |
| `ink-900` | `#292724` | Japanese ink-inspired text |
| `gold-500` | `#B99A5B` | Premium decorative accents |

Warna indigo, matcha, dan gold hanya digunakan pada elemen dekoratif, ilustrasi, atau section tertentu. Jangan menjadikannya primary brand colors.

## 3.2. Color Ratio

Komposisi warna yang disarankan:

| Color Group | Ratio |
|---|---:|
| Cream / Neutral | 65–70% |
| Brand Red / Marun | 15–20% |
| Blush | 5–10% |
| Edo Accent Colors | 5% |

Jangan menggunakan merah sebagai background untuk seluruh section.

Merah berfungsi sebagai penekanan visual, bukan sebagai warna dominan seluruh website.

## 3.3. Semantic Color Mapping

| UI Element | Color |
|---|---|
| Main background | `cream-100` |
| Navbar | `cream-50` |
| Card background | `cream-50` |
| Primary button | `brand-600` |
| Primary button hover | `brand-800` |
| Primary text | `brand-950` |
| Heading | `brand-800` |
| Secondary background | `blush-200` |
| Border | `blush-300` |
| Footer background | `brand-800` |
| Footer text | `cream-50` |
| Link | `brand-600` |
| Link hover | `brand-800` |

Verifikasi contrast ratio sesuai WCAG 2.2 AA. Teks normal membutuhkan rasio minimal 4.5:1 dan teks besar minimal 3:1.

---

# 4. Typography System

## 4.1. Typography Direction

Tipografi menggabungkan tiga karakter:

- Brush typography untuk aksen artistik Jepang.
- Mincho typography untuk heading editorial.
- Gothic typography untuk keterbacaan modern.

Hindari penggunaan font brush pada paragraf panjang.

## 4.2. Font Families

| Token | Font | Usage |
|---|---|---|
| `font-hero` | Yuji Boku | Hero headline, short Japanese accents |
| `font-display` | Shippori Mincho B1 | Section headings, card titles |
| `font-sans` | Zen Kaku Gothic New | Body, navigation, forms, buttons |

### Font Hierarchy

| Element | Style |
|---|---|
| Hero H1 | `font-hero` |
| Section H2 | `font-display` |
| Card H3 | `font-display` |
| Body text | `font-sans` |
| Navigation | `font-sans` |
| Button | `font-sans` |
| Caption | `font-sans` |

### Typography Scale

| Element | Tailwind Class |
|---|---|
| Hero H1 | `tw-text-[clamp(2.75rem,7vw,5.5rem)] tw-leading-[1.2]` |
| Section H2 | `tw-text-[clamp(1.875rem,4vw,3rem)] tw-leading-snug` |
| Card H3 | `tw-text-xl tw-leading-snug` |
| Body | `tw-text-base tw-leading-relaxed` |
| Small text | `tw-text-sm tw-leading-relaxed` |
| Caption | `tw-text-xs tw-leading-relaxed` |

### Typography Rules

- Yuji Boku maksimal satu kali dalam satu viewport.
- Gunakan font display untuk heading, bukan semua elemen.
- Jangan menggunakan letter spacing yang terlalu lebar pada teks Jepang.
- Gunakan line-height yang nyaman untuk Japanese characters.
- Headline Jepang dapat menggunakan kanji pendek sebagai aksen.
- Jangan membuat seluruh heading menggunakan uppercase.
- Pastikan fallback font tersedia untuk Japanese, Indonesian, dan Latin characters.

## 4.3. Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<link
  href="https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@600;700&family=Yuji+Boku&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap"
  rel="stylesheet"
>
```

Font loading harus menggunakan strategi yang menghindari layout shift.

---

# 5. Edo-Inspired Visual Elements

## 5.1. Washi Texture

Gunakan tekstur kertas tradisional Jepang sebagai layer background yang sangat subtle.

Karakteristik:
- Off-white / cream.
- Fine paper grain.
- Opacity rendah.
- Tidak mengganggu teks.
- Tidak digunakan pada seluruh komponen secara bersamaan.

Washi texture dapat digunakan pada:
- Hero background.
- About section.
- Quote / testimonial section.
- Footer decorative layer.

Hindari tekstur yang terlalu kasar atau terlihat seperti kertas tua yang rusak.

## 5.2. Ukiyo-e Inspired Illustrations

Gunakan ilustrasi yang terinspirasi dari seni ukiyo-e, bukan menyalin karya tertentu.

Objek visual yang relevan:
- Osaka Castle.
- Gunung Fuji.
- Sakura.
- Japanese streetscape.
- Traditional Japanese architecture.
- Japanese river and bridges.
- Cultural activities.

Ilustrasi dapat digunakan untuk:
- Hero background.
- Section divider.
- Event poster.
- Decorative visual.

Gaya ilustrasi:
- Flat illustration.
- Limited color palette.
- Organic linework.
- Vintage print texture.
- Minimal composition.

## 5.3. Traditional Patterns

Pola Jepang dapat digunakan sebagai elemen dekoratif.

| Pattern | Meaning / Impression | Usage |
|---|---|---|
| Seigaiha (青海波) | Harmony, continuity | Background |
| Asanoha (麻の葉) | Growth, vitality | Decorative accents |
| Kikkō (亀甲) | Stability, longevity | Border accents |
| Shippo (七宝) | Connection, harmony | Community section |

Gunakan pattern dengan opacity rendah dan area terbatas.

Jangan menggabungkan semua pola dalam satu section.

## 5.4. Decorative Shapes

Gunakan bentuk visual berikut:
- Circular emblem.
- Double rings.
- Japanese seal-inspired stamps.
- Horizontal ribbons.
- Vertical Japanese text.
- Thin decorative borders.

Dekorasi harus memiliki tujuan visual yang jelas.

Hindari:
- Floating decorations berlebihan.
- Terlalu banyak ornamental lines.
- Random Japanese kanji.
- Simbol Jepang tanpa konteks.

---

# 6. Layout & Spacing System

## 6.1. Container

Main container:

```html
<div class="tw-mx-auto tw-w-full tw-max-w-6xl tw-px-4 sm:tw-px-6 lg:tw-px-8">
  <!-- Content -->
</div>
```

Maximum width: `1152px`

Untuk Hero dan editorial sections, container dapat diperluas hingga `1280px` jika diperlukan.

## 6.2. Section Spacing

| Breakpoint | Spacing |
|---|---|
| Mobile | `tw-py-14` |
| Tablet | `tw-py-16` |
| Desktop | `tw-py-24` |

Standard section:

```html
<section class="tw-py-16 md:tw-py-24">
```

## 6.3. Grid System

Default card grid:

```html
<div class="tw-grid tw-grid-cols-1 tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
```

Guidelines:
- Mobile: 1 column.
- Tablet: 2 columns.
- Desktop: 3 columns.
- Editorial sections dapat menggunakan asymmetric grids.
- Hindari grid yang terlalu padat.

## 6.4. Responsive Breakpoints

Gunakan breakpoint Tailwind yang sudah tersedia:

| Breakpoint | Width |
|---|---:|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

Desain harus mobile-first.

---

# 7. Shape & Component Styling

## 7.1. Border Radius

OJIC menggunakan bentuk yang lebih restrained daripada desain startup modern.

| Token | Value | Usage |
|---|---|---|
| `rounded-sm` | `0.125rem` | Small UI |
| `rounded-md` | `0.375rem` | Input |
| `rounded-lg` | `0.5rem` | Standard cards |
| `rounded-card` | `1rem` | Feature cards |
| `rounded-full` | `9999px` | Primary buttons |

Gunakan rounded-full terutama pada tombol dan badge, bukan semua card.

## 7.2. Borders

Gunakan border tipis dengan warna blush atau marun.

```html
<div class="tw-border tw-border-blush-300">
```

Border decorative:
- 1px untuk card.
- 1px–2px untuk section dividers.
- 2px untuk emblem / decorative elements.

## 7.3. Shadows

Gunakan shadow secara minimal.

```html
tw-shadow-sm
tw-shadow-md
```

Hindari shadow hitam yang terlalu kuat.

Komponen utama harus tetap terlihat elegan dan ringan.

---

# 8. Button System

## 8.1. Primary Button

Primary button digunakan untuk CTA utama.

```html
<button
  class="tw-rounded-full tw-bg-brand-600 tw-px-6 tw-py-3
         tw-font-bold tw-text-cream-50
         tw-transition-colors tw-duration-200
         hover:tw-bg-brand-800
         focus-visible:tw-outline-2
         focus-visible:tw-outline-offset-2
         focus-visible:tw-outline-brand-800
         disabled:tw-opacity-50"
>
  Join the Community
</button>
```

## 8.2. Secondary Button

```html
<button
  class="tw-rounded-full tw-border-2 tw-border-brand-600
         tw-px-6 tw-py-3 tw-font-bold tw-text-brand-600
         tw-transition-colors
         hover:tw-bg-blush-200 hover:tw-text-brand-800
         focus-visible:tw-outline-2
         focus-visible:tw-outline-offset-2
         focus-visible:tw-outline-brand-800"
>
  Explore Events
</button>
```

## 8.3. Button Rules

- Primary CTA maksimal satu dominant button per section.
- CTA harus memiliki label yang jelas.
- Jangan menggunakan label ambigu seperti “Click Here”.
- Gunakan icon hanya jika menambah makna.
- Pastikan keyboard focus terlihat.
- Hover effect harus subtle.

---

# 9. Card System

## 9.1. Standard Card

```html
<article
  class="tw-rounded-card tw-border tw-border-blush-300
         tw-bg-cream-50 tw-p-6"
>
  <h3 class="tw-font-display tw-text-xl tw-font-semibold tw-text-brand-800">
    Community Activities
  </h3>

  <p class="tw-mt-3 tw-font-sans tw-leading-relaxed tw-text-brand-950">
    Discover cultural events and meaningful connections.
  </p>
</article>
```

## 9.2. Card Variants

### Standard Card
Untuk Benefits, FAQ, dan informasi umum.

### Editorial Card
Untuk News, Events, dan Stories.

Karakter:
- Image-led.
- Minimal border.
- Typography yang kuat.
- Layout asimetris jika relevan.

### Feature Card
Untuk highlight kegiatan utama.

Karakter:
- Background cream atau blush.
- Large visual.
- CTA yang jelas.

### Cultural Card
Untuk aktivitas lintas budaya.

Karakter:
- Pattern decorative.
- Subtle accent colors.
- Editorial image composition.

---

# 10. Landing Page UX Architecture

## 10.1. Navigation

Navigation harus sederhana dan mudah dipahami oleh pengguna Jepang maupun internasional.

Menu:
- Home
- About
- Activities
- Events
- Community
- FAQ

CTA:
- Join OJIC

Language Switcher:
- EN
- 日本語
- ID

UX Requirements:
- Sticky navigation.
- Mobile hamburger menu.
- Responsive layout.
- Active section indicator.
- Accessible language selector.
- Smooth scrolling yang menghormati reduced motion.
- Navbar tidak menutupi anchor headings.

Visual:
- Cream background.
- Thin blush border.
- Logo emblem.
- Minimal Japanese-inspired decorative elements.

## 10.2. Hero Section

Hero merupakan visual utama website.

### Layout

Gunakan editorial asymmetrical layout:

- Left: headline, subheadline, CTA.
- Right: large cultural photograph atau ilustrasi ukiyo-e-inspired.
- Background: cream dengan subtle washi texture.
- Decorative elements: emblem rings, Japanese seal, vertical kanji.

### Content

Headline:

**Connecting Cultures, Building Community.**

Subheadline:

A welcoming community in Osaka bringing together Japanese, Indonesian, and Southeast Asian people through culture, friendship, and shared experiences.

CTA:
- Join the Community
- Explore Our Activities

### Visual Elements

- Large serif headline.
- Brush typography untuk aksen pendek.
- Rounded editorial image.
- Japanese-inspired ornament.
- Subtle decorative red accent.

### Hero Interaction

Hero dapat memiliki tiga pilihan pengalaman:

1. Language Exchange
2. Cultural Activities
3. Local Exploration

Setiap pilihan memperbarui:
- Visual preview.
- Description.
- CTA destination.

Tidak menggunakan autoplay.

## 10.3. About Section

Tujuan:
Menjelaskan identitas, visi, dan misi OJIC.

Visual:
- Editorial layout.
- Foto komunitas.
- Emblem decoration.
- Japanese-inspired typography.

Konten:
- About OJIC.
- Mission.
- Vision.
- Community values.

## 10.4. Statistics Section

Statistik harus menggunakan data aktual.

Contoh metric:
- Community Members.
- Cultural Events.
- Countries Represented.
- Activities Organized.

Jangan menampilkan angka placeholder sebagai data nyata.

## 10.5. Benefits Section

Menjelaskan manfaat bergabung.

Contoh:
- Language Exchange.
- Cultural Understanding.
- Friendship & Networking.
- Local Activities.
- Community Support.
- Southeast Asian Connections.

Gunakan icon minimal dan card sederhana.

## 10.6. Gallery Section

Gallery menampilkan momen komunitas.

Visual:
- Editorial photography.
- Asymmetric grid.
- Natural lighting.
- Warm color grading.

Foto harus merepresentasikan keberagaman anggota.

Pastikan foto yang menampilkan individu digunakan dengan izin yang sesuai.

## 10.7. News Section

Menampilkan:
- Community Updates.
- Cultural Stories.
- Announcements.
- Activities Recap.

Gunakan editorial card layout.

## 10.8. Events Section

Menampilkan event mendatang.

Setiap event card memiliki:
- Event title.
- Date.
- Location.
- Description.
- Event image.
- Registration CTA.

Gunakan visual poster-inspired yang memiliki sentuhan Jepang klasik.

## 10.9. Team Section

Menampilkan pengurus dan anggota inti komunitas.

Visual:
- Portrait photography.
- Minimal card.
- Clean typography.
- Optional Japanese decorative seal.

Hindari desain corporate yang terlalu formal.

## 10.10. Partners Section

Menampilkan partner dan organisasi yang mendukung OJIC.

Visual:
- Logo grid.
- Neutral background.
- Equal visual treatment.
- Clear spacing.

Logo partner tidak boleh diubah tanpa izin.

## 10.11. Testimonials Section

Menampilkan pengalaman anggota.

Visual:
- Editorial quote.
- Mincho typography.
- Subtle Japanese ornament.

Testimonials harus berasal dari anggota nyata dengan izin yang sesuai.

## 10.12. FAQ Section

Gunakan accordion yang accessible.

Contoh:
- Who can join OJIC?
- Is Japanese language proficiency required?
- Can Southeast Asian people join?
- What activities does OJIC organize?
- How can I participate?

## 10.13. Join Section

Section CTA akhir.

Headline:

**Be Part of a Community Beyond Borders.**

CTA:
- Join OJIC
- Contact Us

Visual:
- Background brand red atau marun.
- Typography cream.
- Emblem decorative.
- Subtle pattern.

Jangan mengklaim fitur pendaftaran sudah tersedia jika belum diimplementasikan.

## 10.14. Footer

Footer menggunakan background `brand-800`.

Isi:
- Logo.
- Short description.
- Navigation.
- Social media.
- Contact information.
- Language selector.
- Copyright.

Visual:
- Cream typography.
- Subtle pattern.
- Minimal decorative emblem.

---

# 11. Component Architecture

## 11.1. Navigation Components

`FrontEnd/Components/Navigation`

Tanggung jawab:
- Navbar.
- Responsive navigation.
- Language switcher.
- CTA button.
- Mobile menu.

## 11.2. Footer Components

`FrontEnd/Components/Footer`

Tanggung jawab:
- Footer navigation.
- Social media links.
- Community information.
- Copyright.

## 11.3. Home Sections

`Home/Sections/`

Struktur:

```text
Home/
├── Sections/
│   ├── HeroSection
│   ├── AboutSection
│   ├── StatsSection
│   ├── BenefitsSection
│   ├── GallerySection
│   ├── NewsSection
│   ├── EventsSection
│   ├── TeamSection
│   ├── PartnersSection
│   ├── TestimonialsSection
│   ├── FAQSection
│   └── JoinSection
```

## 11.4. Shared UI Components

| Component | Purpose |
|---|---|
| `SectionHeading` | Consistent section headings |
| `AnimatedHeading` | Scroll-triggered heading animation |
| `RevealCard` | Reveal animation |
| `HighlightedText` | Text highlight |
| `Button` | Reusable button variants |
| `Card` | Standard card |
| `Badge` | Label / tag |
| `Accordion` | FAQ |
| `LanguageSwitcher` | Language selection |

### Authentication Pages

Halaman login, register, dan pemulihan akun menggunakan foto Osaka Castle sebagai latar dengan satu panel glass yang subtil. Gunakan warna cream, marun, dan merah dari palet OJIC; jaga kontras teks dan field, serta hindari neon atau efek glass yang berlebihan. Foto harus menyertakan atribusi dan tautan lisensi.

## 11.5. Motion Guidelines

Gunakan Motion untuk animasi yang subtle.

Contoh:
- Fade in.
- Slide up.
- Image reveal.
- Staggered card animation.
- Subtle hover movement.

Durasi:
- Micro interaction: 150–250ms.
- Section reveal: 400–600ms.
- Stagger: 50–100ms.

Hindari:
- Bounce animation berlebihan.
- Infinite animation.
- Auto-scrolling.
- Motion yang mengganggu pembacaan.
- Animasi dekoratif yang tidak memiliki tujuan.

`HighlightedText` berbasis Rough Notation dapat dipertahankan, tetapi tidak perlu digunakan pada semua heading.

---

# 12. Tailwind CSS Implementation

## 12.1. Namespace Compatibility

Untuk menghindari konflik dengan CSS global dan komponen lainnya, gunakan prefix `tw-` jika project telah mengadopsi konfigurasi tersebut.

Seluruh class contoh pada dokumen ini menggunakan prefix `tw-`.

Jangan mengubah konfigurasi Tailwind yang sudah ada tanpa memeriksa:
- Tailwind version.
- Content paths.
- Existing plugins.
- Existing theme.
- Existing prefix.
- CSS entry point.

## 12.2. Theme Configuration

Contoh untuk Tailwind CSS dengan konfigurasi `theme.extend`:

```js
theme: {
  extend: {
    colors: {
      brand: {
        50: '#FDF3F1',
        100: '#FBE3DF',
        500: '#E2462D',
        600: '#D23118',
        700: '#AE2A19',
        800: '#8B2A23',
        950: '#3F100D',
      },
      blush: {
        200: '#F2D4CF',
        300: '#E6B8B1',
      },
      cream: {
        50: '#FFFEFA',
        100: '#FEF4EA',
      },
      indigo: {
        900: '#24364B',
      },
      matcha: {
        800: '#566B4F',
      },
      ink: {
        900: '#292724',
      },
      gold: {
        500: '#B99A5B',
      },
    },

    fontFamily: {
      hero: [
        '"Yuji Boku"',
        '"Hiragino Mincho ProN"',
        '"Yu Mincho"',
        'serif',
      ],
      display: [
        '"Shippori Mincho B1"',
        '"Hiragino Mincho ProN"',
        '"Yu Mincho"',
        'serif',
      ],
      sans: [
        '"Zen Kaku Gothic New"',
        '"Hiragino Sans"',
        '"Yu Gothic"',
        'sans-serif',
      ],
    },

    borderRadius: {
      card: '1rem',
    },

    maxWidth: {
      'ojic-container': '72rem',
    },
  },
},
```

Catatan:

- Konfigurasi di atas merupakan contoh untuk project yang menggunakan `tailwind.config.js`.
- Jika project menggunakan Tailwind CSS v4 dengan CSS-first configuration, sesuaikan token melalui `@theme`.
- Jangan menduplikasi token jika sudah tersedia di `resources/css/app.css`.
- Pertahankan konfigurasi `content`, plugin, dan prefix project yang sudah ada.

---

# 13. Accessibility

OJIC harus dapat digunakan oleh pengunjung dengan berbagai kebutuhan.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Skip navigation link.
- Keyboard-accessible navigation.
- Visible `focus-visible`.
- Accessible labels.
- Meaningful alt text.
- Accessible accordion.
- Sufficient color contrast.
- Screen reader announcements untuk perubahan konten dinamis.
- Language attribute yang benar.

## Language Support

Setiap halaman harus memiliki `lang` yang sesuai.

Contoh:

```html
<html lang="en">
```

Untuk konten multilingual:

```html
<p lang="ja">文化を越えて、人と人をつなぐ。</p>

<p lang="id">
  Menghubungkan budaya dan mempererat hubungan antarmanusia.
</p>
```

Language switcher harus memperbarui bahasa halaman, bukan sekadar mengganti label navigasi.

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Pastikan konten tidak bergantung pada animasi untuk dapat diakses.

---

# 14. Content & Photography Direction

## 14.1. Photography

Gunakan fotografi yang menggambarkan:

- Japanese local culture.
- Indonesian cultural activities.
- Southeast Asian diversity.
- Osaka streets and landmarks.
- Community gatherings.
- Language exchange.
- Shared meals.
- Cultural workshops.

Photography harus terasa natural, warm, dan authentic.

## 14.2. Image Treatment

- Warm color grading.
- Natural lighting.
- Balanced contrast.
- Minimal artificial filters.
- Rounded corners secara terbatas.
- Editorial cropping.

Hindari penggunaan stock photos yang terlalu generik.

## 14.3. Cultural Representation

Jangan hanya menampilkan:
- Japanese people dalam konteks formal.
- Indonesian people dalam pakaian tradisional.
- Asia Tenggara sebagai satu identitas budaya yang seragam.

Tampilkan keberagaman melalui kehidupan sehari-hari, interaksi, kegiatan komunitas, dan berbagai latar belakang.

---

# 15. UX & Performance Requirements

## UX

- Mobile-first responsive design.
- Clear navigation hierarchy.
- CTA yang konsisten.
- Section spacing yang nyaman.
- Accessible interaction states.
- Form validation yang jelas.
- Error message tidak hanya menggunakan warna.
- Empty states harus informatif.

## Performance

- Optimized images.
- Responsive image sources.
- Lazy loading untuk gambar di bawah fold.
- Font loading yang efisien.
- Minimal layout shift.
- Hindari penggunaan gambar berukuran besar tanpa optimasi.
- Gunakan animasi hanya jika diperlukan.

## SEO

- Semantic page structure.
- Descriptive title.
- Meta description.
- Open Graph metadata.
- Proper heading hierarchy.
- Meaningful image alt text.
- Canonical URL jika diperlukan.
- Multilingual metadata sesuai bahasa halaman.

---

# 16. Design Do's & Don'ts

## Do

- Gunakan cream sebagai background utama.
- Gunakan marun dan merah sebagai aksen.
- Gunakan Mincho pada heading editorial.
- Gunakan brush typography secara terbatas.
- Gunakan washi texture dengan opacity rendah.
- Gunakan foto komunitas yang autentik.
- Gunakan komposisi editorial asimetris.
- Gunakan whitespace untuk menciptakan kesan elegan.
- Gunakan pattern Jepang secara selektif.
- Pertahankan konsistensi desain pada seluruh section.

## Don't

- Jangan menggunakan dekorasi bendera Jepang dan Indonesia secara berlebihan.
- Jangan menggunakan kanji acak sebagai dekorasi.
- Jangan membuat website terlihat seperti museum.
- Jangan menggunakan brush font pada paragraf.
- Jangan membuat seluruh card berbentuk pill.
- Jangan menggunakan red background pada setiap section.
- Jangan menggunakan gradient neon.
- Jangan menggunakan terlalu banyak shadow.
- Jangan membuat animasi berlebihan.
- Jangan menggunakan data statistik fiktif sebagai data nyata.
- Jangan mengasumsikan seluruh pengunjung adalah orang Indonesia.

---

# 17. Final Visual Direction

OJIC Landing Page harus memiliki karakter visual yang dapat dikenali sebagai komunitas lintas budaya di Osaka.

Visual utama:

- Warm washi-inspired background.
- Japanese editorial typography.
- Edo-inspired ornaments.
- Subtle ukiyo-e illustrations.
- Marun and red brand accents.
- Modern asymmetrical layouts.
- Authentic community photography.
- Inclusive, multilingual user experience.

**Final Design Statement:**

OJIC is a modern multicultural community inspired by the timeless aesthetics of Japanese heritage. Its visual identity combines the elegance of the Edo period, the warmth of traditional washi textures, and the openness of contemporary community design to create a welcoming digital space for Japanese, Indonesian, and Southeast Asian people in Osaka.

The website should feel culturally rich without being visually overwhelming, elegant without being formal, and distinctly Japanese-inspired while remaining inclusive to everyone.