# Portofolio Rivan

**Muhamad Rivan Sahronie · [mrivans.my.id](https://mrivans.my.id)**

Situs portofolio satu halaman dalam bahasa Indonesia dan Inggris. Pengunjung dapat melihat proyek, riwayat kerja, keahlian beserta tempat pemakaiannya, dan pendidikan, lalu mengirim pesan lewat email. Situs ini dibuat dengan React dan Vite, disajikan sebagai berkas statis di Vercel, dan tidak memakai basis data.

_A one-page portfolio in Indonesian and English, built with React, TypeScript, Tailwind CSS, and Vite._

![Halaman pembuka portofolio dengan ilustrasi Rivan](public/og-image.png)

## Panduan cepat

| Saya ingin…                            | Mulai di sini                                                     |
| -------------------------------------- | ----------------------------------------------------------------- |
| Menjalankan situs untuk pertama kali   | [Instalasi lokal](#instalasi-lokal)                               |
| Menemukan bagian halaman               | [Peta halaman](#peta-halaman)                                     |
| Mengganti teks, pengalaman, atau CV    | [Peta sumber konten](#peta-sumber-konten)                         |
| Menambah proyek                        | [Menambah proyek](#menambah-proyek)                               |
| Memahami susunan kode dan alur datanya | [Struktur proyek](#struktur-proyek) · [Alur konten](#alur-konten) |
| Mengubah tampilan atau gerak           | [Desain dan aksesibilitas](#desain-dan-aksesibilitas)             |
| Menambah layanan atau skrip dari luar  | [Keamanan](#keamanan)                                             |
| Memeriksa hasil sebelum tayang         | [Pengujian](#pengujian) · [Publikasi](#publikasi)                 |
| Menelusuri kendala                     | [Pemecahan masalah](#pemecahan-masalah)                           |

## Instalasi lokal

| Alat    | Kebutuhan                                                               |
| ------- | ----------------------------------------------------------------------- |
| Node.js | 20.19 ke atas di seri 20, atau 22.12 ke atas. GitHub Actions memakai 24 |
| pnpm    | 12                                                                      |

```bash
git clone https://github.com/rrivnsh/van-portfolio.git
cd van-portfolio
pnpm install
pnpm dev
```

Buka alamat yang tampil di terminal, biasanya `http://localhost:5173`. Proyek ini tidak memerlukan variabel lingkungan.

### Perintah proyek

| Perintah         | Kegunaan                                                                         |
| ---------------- | -------------------------------------------------------------------------------- |
| `pnpm dev`       | Menjalankan situs dengan pemuatan ulang saat berkas berubah                      |
| `pnpm build`     | Membuat hasil produksi di `dist/`, termasuk halaman pembuka yang sudah jadi HTML |
| `pnpm preview`   | Menyajikan `dist/` dengan header keamanan yang sama seperti situs aslinya        |
| `pnpm lint`      | Memeriksa kode dengan ESLint, termasuk batas 300 baris per berkas kode           |
| `pnpm typecheck` | Memeriksa tipe TypeScript tanpa menulis JavaScript                               |
| `pnpm format`    | Merapikan semua berkas dengan Prettier                                           |
| `pnpm test`      | Membuat hasil produksi, lalu menjalankan tes di browser                          |

## Peta halaman

| Bagian     | Tautan          | Komponen                                                    |
| ---------- | --------------- | ----------------------------------------------------------- |
| Pembuka    | `#hero`         | [OverviewSection.tsx](src/sections/OverviewSection.tsx)     |
| Proyek     | `#work`         | [ProjectsSection.tsx](src/sections/ProjectsSection.tsx)     |
| Pengalaman | `#journey`      | [ExperienceSection.tsx](src/sections/ExperienceSection.tsx) |
| Keahlian   | `#capabilities` | [SkillsSection.tsx](src/sections/SkillsSection.tsx)         |
| Pendidikan | `#foundations`  | [EducationSection.tsx](src/sections/EducationSection.tsx)   |
| Kontak     | `#contact`      | [ContactSection.tsx](src/sections/ContactSection.tsx)       |

Navigasi berada di dock bawah layar, [Dock.tsx](src/components/Dock.tsx). Urutan bagian dan labelnya berasal dari [navigation.ts](src/config/navigation.ts).

## Peta sumber konten

Teks disimpan berpasangan di [id/translation.json](src/locales/id/translation.json) dan [en/translation.json](src/locales/en/translation.json). Gunakan kunci yang sama di kedua berkas.

| Yang ingin diubah              | Berkas utama                                                          | Kunci terjemahan                      |
| ------------------------------ | --------------------------------------------------------------------- | ------------------------------------- |
| Sapaan dan perkenalan          | Hanya terjemahan                                                      | `hero`                                |
| Proyek                         | [projectsData.ts](src/config/projectsData.ts)                         | `data.<proyek>_desc`, `_contribution` |
| Riwayat kerja                  | [experienceData.ts](src/config/experienceData.ts)                     | `data.exp_*`                          |
| Daftar keahlian                | [skillsData.ts](src/config/skillsData.ts)                             | `skills`, `skills_section`            |
| Pendidikan                     | [EducationSection.tsx](src/sections/EducationSection.tsx)             | `education`                           |
| Email dan tautan kontak        | [contactData.ts](src/config/contactData.ts)                           | `contact`                             |
| Berkas CV                      | [src/assets/cv](src/assets/cv) · [useCv.ts](src/hooks/useCv.ts)       | `hero.cta_cv`                         |
| Judul tab dan pratinjau tautan | [index.html](index.html) · [og-image.png](public/og-image.png)        | Tidak ada                             |
| Ringkasan untuk mesin AI       | [llms.txt](public/llms.txt) · [ard.json](public/.well-known/ard.json) | Tidak ada                             |

> [!NOTE]
> `index.html`, `llms.txt`, dan `ard.json` ditulis terpisah dari berkas terjemahan. Setelah mengubah proyek, pengalaman, atau perkenalan, perbarui juga ketiganya dan tanggal di [sitemap.xml](public/sitemap.xml).

### Menambah proyek

1. Letakkan dua gambar WebP di [src/assets/projects](src/assets/projects): `nama.webp` dan `nama-small.webp`. Lebar versi kecil adalah 60% dari aslinya, misalnya 1280 px menjadi 768 px.
2. Tambahkan satu entri di [projectsData.ts](src/config/projectsData.ts). Urutan di daftar adalah urutan di halaman.
3. Tambahkan deskripsinya di kedua berkas terjemahan.

```ts
{
  id: "nama",
  title: "Nama Proyek",
  desc: "data.nama_desc",
  contribution: "data.nama_contribution",
  tech: ["React.js", "Laravel"],
  colors: ["#17245c", "#fff3e1"],
  image: projectImage("nama", 1280, 800),
  link: "https://contoh.id",
  year: "2026",
  role: "Frontend Developer",
}
```

- `colors` berisi warna latar, lalu warna teks. Kontrasnya minimal 4,5:1.
- Isi `link` untuk situs yang aktif. Jika hanya ada kode sumber, isi `repo`.
- `phone` dan `award` boleh dikosongkan. Tangkapan layar ponsel berukuran 480x1039 px.
- `tech` ikut menjadi bukti di bagian Keahlian. Pakai nama yang sama dengan daftar di [skillsData.ts](src/config/skillsData.ts), atau daftarkan nama lainnya di `ALIASES`.

### Menambah pengalaman

Tambahkan entri di [experienceData.ts](src/config/experienceData.ts), lalu isi jabatan, tempat, periode, dan poin pekerjaannya di kedua berkas terjemahan. Pertahankan `id` 4 dan 5 karena bagian Pendidikan memakainya untuk menampilkan kegiatan selama kuliah.

## Struktur proyek

```text
van-portfolio/
├── .github/workflows/       Pemeriksaan otomatis di GitHub Actions
├── public/                  Ikon, gambar pratinjau, robots.txt, sitemap.xml, llms.txt
├── src/
│   ├── assets/              Gambar, huruf, dan CV
│   ├── components/          Bagian antarmuka yang dipakai bersama
│   ├── config/              Data proyek, pengalaman, keahlian, kontak, navigasi
│   ├── hooks/               CV per bahasa, jam Jakarta, navigasi bagian
│   ├── locales/             Teks Indonesia dan Inggris
│   ├── sections/            Bagian halaman
│   ├── styles/              Gaya per bagian, seluruh gerak ada di motion.css
│   ├── analytics.ts         Google Analytics, dimuat setelah interaksi pertama
│   ├── App.tsx              Susunan halaman
│   ├── i18n.ts              Pengaturan dua bahasa
│   ├── main.tsx             Titik masuk di browser
│   └── prerender.tsx        Titik masuk saat build, menghasilkan HTML halaman pembuka
├── scripts/prerender.js     Mengisi dist/index.html dengan halaman pembuka
├── tests/                   Tes di browser
├── DESIGN.md                Arah desain, nada tulisan, dan aturan kode
├── index.html               Metadata, pemilihan bahasa, isi cadangan tanpa JavaScript
├── vercel.json              Header keamanan dan cache
└── vite.config.ts           Konfigurasi build
```

### Teknologi

| Kebutuhan      | Implementasi                                           |
| -------------- | ------------------------------------------------------ |
| Antarmuka      | React 19, TypeScript                                   |
| Gaya           | Tailwind CSS 4 dan CSS                                 |
| Gerak          | CSS scroll-driven animations, tanpa pustaka animasi    |
| Dua bahasa     | i18next, react-i18next                                 |
| Huruf dan ikon | Gilda Display dan Hanken Grotesk (lokal), Lucide React |
| Build          | Vite 8                                                 |
| Pemeriksaan    | ESLint, Prettier, Playwright                           |

## Alur konten

```mermaid
flowchart LR
    A["config: proyek, pengalaman, keahlian"] --> D["sections"]
    B["locales: id dan en"] --> C["index.html memilih bahasa"]
    C --> D
    E["assets: gambar asli dan versi kecil"] --> A
    D --> F["App.tsx"]
    F --> G["dist: berkas statis"]
    G --> H["Vercel dengan header dari vercel.json"]
```

1. **Bahasa** mengikuti pilihan terakhir pengunjung, lalu bahasa browsernya. Selain bahasa Indonesia, situs tampil dalam bahasa Inggris.
2. **Halaman pembuka** sudah berbentuk HTML dalam kedua bahasa, jadi langsung terlihat sebelum JavaScript selesai diunduh. React lalu melanjutkannya dan memuat bagian lain.
3. **Keahlian** dihubungkan otomatis dengan `tech` pada data proyek dan pengalaman. Keahlian yang belum punya bukti tampil sebagai teks biasa.
4. **Gambar proyek** tersedia dalam dua ukuran. Browser memilih yang sesuai dengan layar.

## Desain dan aksesibilitas

Halaman disusun sebagai tumpukan lembar berwarna. Gerak mengikuti posisi gulir, sehingga berbalik saat pengunjung menggulir ke atas. Arah desain, warna, huruf, nada tulisan, dan aturan kode dijelaskan di [DESIGN.md](DESIGN.md).

- Browser yang belum mendukung animasi gulir menampilkan susunan diam yang lengkap. Pengunjung yang memilih pengurangan gerak mendapat versi yang sama.
- Semua tautan dan tombol dapat dipakai dengan keyboard, dan fokusnya selalu terlihat.
- Kontras teks minimal 4,5:1, dan menu di dock setinggi minimal 44 px.

## Keamanan

Header keamanan situs diatur di [vercel.json](vercel.json). `pnpm preview` dan tes memakai header yang sama, sehingga pelanggaran terlihat sebelum tayang.

- **Content-Security-Policy** hanya mengizinkan berkas dari situs ini dan Google Analytics. Skrip dan gaya sebaris ditolak, jadi simpan keduanya di berkas tersendiri. Satu-satunya pengecualian adalah skrip pemilih bahasa di `index.html`, yang diizinkan lewat hash. Jika skrip itu diubah, konsol browser di `pnpm preview` menampilkan hash baru untuk `vercel.json`.
- Komponen halaman pembuka dan dock tidak boleh memakai atribut `style`, karena HTML hasil build juga terkena aturan ini.
- Untuk menambah layanan luar, daftarkan domainnya di arahan yang sesuai, misalnya `connect-src` untuk API.
- Google Analytics dimuat setelah interaksi pertama, dan sinyal iklannya dimatikan.
- Semua isi repositori dan `dist/` bersifat publik. Jangan menyimpan kata sandi, token, atau dokumen pribadi di sini.

## Pengujian

Pasang browser untuk tes satu kali, lalu jalankan semuanya.

```bash
pnpm exec playwright install chromium firefox webkit
pnpm test
```

| Berkas                                         | Yang diperiksa                                                        |
| ---------------------------------------------- | --------------------------------------------------------------------- |
| [browsers.spec.ts](tests/browsers.spec.ts)     | Halaman di Chrome, Firefox, dan mesin Safari iPhone, serta CSP        |
| [prerender.spec.ts](tests/prerender.spec.ts)   | Halaman pembuka sebelum dan tanpa JavaScript, dalam bahasa yang benar |
| [layout.spec.ts](tests/layout.spec.ts)         | 11 ukuran layar dari 320 sampai 2560 px, masing-masing dua bahasa     |
| [motion.spec.ts](tests/motion.spec.ts)         | Gerak yang berbalik, tombol putar mundur, dan pengurangan gerak       |
| [navigation.spec.ts](tests/navigation.spec.ts) | Dock, tautan bagian, pilihan bahasa, dan fokus keyboard               |
| [content.spec.ts](tests/content.spec.ts)       | Pesan email, bukti keahlian, unduhan CV, terjemahan, dan data SEO     |

[GitHub Actions](.github/workflows/ci.yml) menjalankan audit dependensi, lint, pemeriksaan tipe, format, dan semua tes pada setiap pull request dan setiap perubahan di `main`.

## Publikasi

Situs disajikan oleh Vercel dari hasil `pnpm build`. Sebelum menggabungkan perubahan ke `main`:

1. Jalankan `pnpm format`, `pnpm lint`, `pnpm typecheck`, dan `pnpm test`.
2. Buka `pnpm preview` dan periksa kedua bahasa, di layar lebar dan di ponsel.
3. Perbarui metadata jika isi utama berubah. Lihat [Peta sumber konten](#peta-sumber-konten).

## Pemecahan masalah

| Kendala                                                                      | Yang perlu diperiksa                                                                     |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Halaman kosong, dan konsol menulis `missing image: nama`                     | `nama.webp` atau `nama-small.webp` belum ada, atau namanya berbeda dari `projectImage()` |
| Teks Inggris muncul di versi Indonesia                                       | Kuncinya belum ada di `src/locales/id/translation.json`                                  |
| Teks tampil seperti `data.nama_desc`                                         | Kuncinya belum ada di kedua berkas terjemahan, atau namanya salah ketik                  |
| Skrip atau gambar dari luar jalan di `pnpm dev`, tetapi tidak setelah tayang | Domainnya belum diizinkan di `vercel.json`. Coba ulang dengan `pnpm preview`             |
| Gerak tidak terlihat                                                         | Browser belum mendukung animasi gulir, atau pengurangan gerak aktif di perangkat         |
| `pnpm test` tidak menemukan browser                                          | Jalankan `pnpm exec playwright install chromium firefox webkit`                          |
| `pnpm test` gagal karena port 4173                                           | Hentikan `pnpm preview` yang masih berjalan                                              |

## Kontak

Muhamad Rivan Sahronie, Bandung · [Email](mailto:muhamadrivansahronie@gmail.com) · [GitHub](https://github.com/rrivnsh) · [LinkedIn](https://www.linkedin.com/in/muhamadrivansahronie)
