# TRUST Translate — Next.js + Sanity CMS

Website TRUST Translate menggunakan Next.js App Router dan Sanity sebagai Headless CMS. Konten bilingual, layanan, harga, contoh terjemahan, Service Agreement, FAQ, kontak, SEO, dan template pesan WhatsApp/email dapat dikelola melalui Sanity Studio.

## Persyaratan
- Node.js **22.12.0 atau lebih baru**.
- npm dan akun Sanity: https://www.sanity.io/

## 1. Buat project Sanity
1. Masuk ke https://www.sanity.io/manage.
2. Buat project baru, misalnya `TRUST Translate`.
3. Buat/pilih dataset bernama `production` (atau nama lain).
4. Buka halaman project dan salin **Project ID** yang ditampilkan pada ringkasan/detail project. ID juga dapat ditemukan di `sanity.config.ts` setelah project terhubung.

## 2. Atur Project ID Sanity
Di folder utama project (sejajar dengan `package.json`), salin `.env.example` menjadi `.env.local`, lalu isi:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=isi_project_id_kamu
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-11-07
```

### Mana yang perlu diubah?
| Pengaturan | Isi | Fungsi |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Project ID dari Sanity Manage | Menghubungkan website ke project Sanity |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` atau nama dataset yang dibuat | Menentukan tempat dokumen CMS disimpan |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Tanggal format `YYYY-MM-DD` | Versi API Sanity |

**Jika mengganti Project ID:** cukup ubah `NEXT_PUBLIC_SANITY_PROJECT_ID` di `.env.local`. Jangan mengubah `projectId` di `sanity.config.ts` atau `lib/sanity.ts`; keduanya membaca environment variable otomatis.

**Jika mengganti dataset:** ubah `NEXT_PUBLIC_SANITY_DATASET`. Dataset baru masih kosong; buat/pindahkan dokumen konten ke dataset tersebut.

**Penting:** Project ID berbeda dengan ID dokumen. Aplikasi menggunakan ID dokumen singleton `siteContent`; biarkan ID tersebut tetap sama.

## 3. Install dependency
Periksa Node.js:

```powershell
node -v
```

Jika lebih rendah dari `v22.12.0`, perbarui Node.js. Lalu jalankan:

```powershell
npm install
```

Tidak perlu menjalankan `sanity init` lagi; konfigurasi dan schema sudah disediakan. Setelah membuat atau mengubah `.env.local`, hentikan server dev lalu jalankan kembali agar variabel baru terbaca.

## 4. Tambahkan CORS origin
Di Sanity Manage → pilih project → **Settings → API → CORS origins**:
1. Tambahkan `http://localhost:3000`.
2. Setelah website online, tambahkan domain production, misalnya `https://domainkamu.com`.
3. Aktifkan **Allow credentials** untuk origin yang dipakai membuka Studio.

## 5. Jalankan website dan CMS

```powershell
npm run dev
```

- Website: http://localhost:3000
- CMS Admin: http://localhost:3000/studio

Login menggunakan akun Sanity yang memiliki akses ke project. Buka **Konten Website**. Jika dokumen belum ada, klik **Create**; konten awal akan terisi otomatis dari website saat ini. Periksa isinya lalu klik **Publish** agar tampil di website.

Konten terpublikasi akan diambil ulang oleh website dalam waktu sekitar 30 detik.

## 6. Bagian yang dapat diedit
| Menu CMS | Isi yang dapat diubah |
|---|---|
| Brand & Kontak | Nama brand, nomor WhatsApp, email |
| Bahasa Indonesia | Navigasi, Hero, seluruh judul/deskripsi section, About, alur, FAQ, kontak, formulir, footer, SEO, template pesan |
| English | Seluruh tulisan yang sama dalam bahasa Inggris |
| Layanan & Harga | Nama dan deskripsi layanan pada kedua bahasa serta harga ID → EN / EN → ID |
| Contoh Terjemahan | Kategori, teks sumber, hasil terjemahan |
| Service Agreement | Judul, paragraf, daftar poin, jenis daftar untuk 10 pasal Indonesia dan 10 pasal Inggris |

- Edit konten Indonesia pada tab **Bahasa Indonesia**.
- Edit konten Inggris pada tab **English**.
- Tombol ID/EN menampilkan bahasa sesuai pilihan. Konten tidak diterjemahkan otomatis.
- Nomor WhatsApp internasional diisi angka dengan kode negara, tanpa `+`, spasi, atau tanda hubung. Contoh `6281234567890`.
- Harga diisi angka tanpa `Rp` atau pemisah ribuan.

## 7. Bagian yang tetap diubah melalui kode
Sanity mengelola konten, bukan struktur desain. Bagian berikut tetap berada di Next.js:
- Warna, font, ukuran, layout, grid, jarak, border, dan bayangan.
- Animasi Hero, scroll reveal, hover card, dan responsivitas.
- Ikon dan ilustrasi berbasis komponen.
- Urutan section, struktur HTML/React, dan ID anchor.
- Perilaku tombol, format harga, dan logika formulir.

Jika hanya ingin mengubah tulisan, harga, FAQ, pasal, atau kontak, gunakan Sanity Studio. Untuk mengubah tampilan atau menambah section, ubah kode dan schema.

## 8. Build dan deploy

```powershell
npm run typecheck
npm run build
npm run start
```

Saat deploy (misalnya Vercel), tambahkan tiga environment variable yang sama di Project Settings → Environment Variables, deploy ulang, dan tambahkan domain production ke CORS origins Sanity.

## File penting
- `sanity.config.ts` — konfigurasi Studio.
- `sanity/schemas/siteContent.ts` — struktur field CMS.
- `sanity/defaultSiteContent.ts` — konten awal website.
- `lib/sanity.ts` — fetch konten Sanity dan fallback.
- `lib/site-content-types.ts` — tipe data CMS.
- `components/landing-page.tsx` — tampilan website.
- `lib/content.ts` — konten fallback bilingual.
- `lib/contact.ts` — helper WhatsApp/email.
- `.env.local` — Project ID dan dataset.
