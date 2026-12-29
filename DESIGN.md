# Sistem desain

Acuan tampilan, nada tulisan, dan aturan kode untuk [portofolio Rivan](README.md). Cara menjalankan dan mengubah isi situs ada di README.

Dial: ENERGY 3 / RHYTHM 2 / MOTION 3

## Arah

- **Produk.** Portofolio Rivan di Bandung, dibaca perekrut dan calon klien.
- **Karakter.** Hangat, terus terang, rapi.
- **Ide.** Halaman adalah tumpukan lembar. Tiap lembar satu bidang warna, satu objek kuat, dan sudut atas yang besar. Bentuk ini diambil dari kaki halaman, bagian yang pertama kali disetujui Rivan.
- **Pembuka dan penutup.** Ilustrasi Rivan menyambut di lembar pertama dan pamit di lembar terakhir, keduanya krem.

Pernah dicoba dan ditolak: palet merah muda dengan potongan kertas, bidang oranye dengan huruf lebar tebal, permainan nama, versi gelap netral dengan jendela browser, dan navbar di atas (tautan biasa maupun lima kolom berketerangan).

## Warna

Lembar membawa `--sheet-bg` dan `--sheet-fg`; `--muted`, `--line`, dan warna tombol dihitung dari keduanya di `src/styles/sheets.css` dan `components.css`. Tidak ada tema terang atau gelap.

| Lembar                                | Asal warna                                                        |
| ------------------------------------- | ----------------------------------------------------------------- |
| `tone-cream`, `tone-sand`, `tone-ink` | Latar, kaus, dan rambut di ilustrasi                              |
| `tone-green`                          | Pendidikan                                                        |
| Proyek                                | Field `colors` di `projectsData.ts`, dari warna produknya sendiri |

Teks di atas lembar minimal 4,5:1.

## Huruf

Gilda Display untuk judul dan kata besar, Hanken Grotesk (400 sampai 600) untuk isi, keduanya di-host sendiri. Gilda hanya punya satu bobot, jadi jangan ditebalkan. Tidak ada huruf mono, label huruf besar, atau nomor urut hiasan.

## Susunan dan gerak

| Bagian       | Isi                                                        | Gerak, dan kebalikannya                           |
| ------------ | ---------------------------------------------------------- | ------------------------------------------------- |
| Dock         | Wajah, lima bagian, bahasa. Di bawah layar, dekat ibu jari | Penanda bergeser, dock menyingkir di kaki halaman |
| Sapaan       | Judul dan ilustrasi besar                                  | Rivan menunduk saat lembar berikutnya naik        |
| TR Moments   | Lapisan asli situsnya                                      | Lapisan turun satu per satu, lalu tegak           |
| Lima proyek  | Satu lembar per proyek                                     | Lembar naik menutupi yang lama                    |
| Pengalaman   | Daftar jabatan yang bisa dibuka                            | Baris naik                                        |
| Keahlian     | Kata besar, pilih untuk melihat pemakaiannya               | Tidak ada                                         |
| Pendidikan   | Satu kalimat                                               | Kata menebal saat dibaca                          |
| Kontak       | Pesan yang bisa disunting, dibuka di aplikasi email        | Tidak ada                                         |
| Kaki halaman | Ilustrasi dan tombol putar mundur                          | Potret naik                                       |

1. Semua gerak terikat posisi gulir, jadi otomatis mundur saat digulir naik.
2. Animasikan `transform` dan `opacity`. Pengecualian: tinggi rincian pengalaman saat dibuka.
3. Aturan di luar blok `prefers-reduced-motion` adalah keadaan selesai. Browser lama, reduced motion, dan layar pendek mendapat susunan itu.
4. Judul dan ilustrasi layar pertama tidak memudar masuk, karena menunda LCP.
5. Tidak ada gerak berulang tanpa henti.
6. Tautan bagian harus menunjuk ke `.sheet-slot` atau `section`, bukan ke `.sheet` yang menempel.

## Isi

Nada rendah hati: sebutkan apa yang dikerjakan, bukan seberapa hebat. Rivan tidak memakai satu gelar seperti "web developer" atau "IT Support"; jabatan hanya muncul di riwayat kerja, sesuai aslinya. Tulis seperti orang bicara: "membuat", "memperbaiki", "ikut mengerjakan", bukan "mengimplementasikan" atau "mengoptimalkan".
Tampilkan hanya karya yang benar dikerjakan Rivan, dengan perannya. Tidak ada angka, testimoni, atau klaim tanpa bukti. Bukti keahlian dihitung dari `experienceData.ts` dan `projectsData.ts`; teknologi yang belum tercatat di sana tampil sebagai teks biasa.

Tangkapan layar diambil pada 1440x900 dan 390x844, lalu disimpan selebar 1280 dan 480 piksel beserta versi kecilnya (60%). `LAYERS` di `TrMoments.tsx` berisi potongan asli tr-moments.my.id.

## Aturan kode

- Satu file paling banyak 300 baris, dijaga oleh ESLint untuk JavaScript dan TypeScript. Pecah menurut tanggung jawab, bukan menurut jumlah baris.
- Nama file, kelas, dan variabel berbahasa Inggris.
- Komentar huruf kecil, dan hanya untuk alasan yang tidak terbaca dari kodenya.
- `config` berisi data, `sections` menyusunnya, `components` dipakai lebih dari satu bagian, `styles` dipisah per bagian dan seluruh gerak ada di `motion.css`.
- Gambar proyek ditampilkan lewat `LazyImage`, supaya ponsel mengunduh ukuran yang kecil.
- Tidak ada skrip atau gaya sebaris di `index.html`, karena ditolak oleh Content-Security-Policy. Pengecualiannya hanya skrip pemilih bahasa, yang diizinkan lewat hash.
