# amrizal.site

Situs portofolio & blog statis milik Muhamad Amrizal Nahar, dibangun dengan **Astro + Tailwind CSS**.
Tidak ada backend, tidak ada database, dan tidak ada CRUD: semua konten berupa file JSON yang di-build menjadi HTML murni.

## Menjalankan secara lokal

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output ke folder public/
npm run preview   # preview hasil build
```

## Struktur

```
src/
├── data/          ← KONTEN (edit di sini)
│   ├── profile.json       profil & ringkasan
│   ├── experiences.json   pengalaman kerja
│   ├── educations.json    pendidikan
│   ├── skills.json        kategori & daftar skill
│   ├── certificates.json  sertifikat
│   ├── projects.json      proyek portofolio
│   ├── posts.json         artikel blog (konten HTML)
│   ├── categories.json    kategori blog
│   └── tags.json          tag blog
├── i18n/          teks UI dua bahasa (id.json, en.json)
├── lib/site.ts    pengaturan situs: email, WhatsApp, GitHub, LinkedIn, GA4
├── views/         template halaman (dipakai bersama oleh ID & EN)
├── components/    navbar, footer, kartu, ikon, dll.
└── pages/         routing: /… = Bahasa Indonesia, /en/… = English
static/            aset yang disalin apa adanya (gambar, favicon, _redirects)
```

## Mengelola konten

| Ingin…                     | Edit file                                                              |
|----------------------------|------------------------------------------------------------------------|
| Menambah artikel           | `src/data/posts.json`: tambah objek baru (`slug` unik, `published_at`) |
| Menambah proyek            | `src/data/projects.json`: urutan di array = urutan tampil              |
| Thumbnail / gambar         | Taruh di `static/images/...`, lalu isi path `/images/...`              |
| Foto profil / CV           | `profile.json` → `photo`, `cv_id`, `cv_en` (file di `static/`)         |
| Kontak & sosmed            | `src/lib/site.ts`                                                      |
| Google Analytics           | `src/lib/site.ts` → `ga4: 'G-XXXXXXX'`                                 |

Field `*_en` boleh `null`. Kalau kosong, halaman EN otomatis memakai teks Indonesia dan menampilkan catatan "konten hanya tersedia dalam Bahasa Indonesia".

Setelah konten diubah, cukup commit & push: GitLab CI akan build dan deploy otomatis.

## Deploy ke GitLab Pages + domain amrizal.site

1. **Push** folder ini sebagai repo GitLab baru:
   ```bash
   git init && git add . && git commit -m "Initial static site"
   git remote add origin git@gitlab.com:<username>/amrizal-site.git
   git push -u origin main
   ```
2. Pipeline `pages` di `.gitlab-ci.yml` berjalan otomatis. Cek di **Build → Pipelines**.
3. Buka **Deploy → Pages**, lalu matikan opsi *Use unique domain* supaya URL-nya stabil.
4. Klik **New Domain** dan isi `amrizal.site`. Ulangi untuk `www.amrizal.site` kalau perlu.
5. Di panel DNS registrar domain, tambahkan record yang ditampilkan GitLab:
   | Type  | Name                                 | Value                                       |
   |-------|--------------------------------------|---------------------------------------------|
   | A     | `@`                                  | `35.185.44.232`                             |
   | TXT   | `_gitlab-pages-verification-code`    | *(kode verifikasi dari GitLab)*             |
   | CNAME | `www`                                | `<username>.gitlab.io`                      |
   > Selalu ikuti nilai yang ditampilkan di halaman domain GitLab karena IP-nya bisa berubah.
6. Klik **Verify**. Setelah terverifikasi, aktifkan **Automatic certificate management using Let's Encrypt** untuk HTTPS.

## Catatan migrasi dari versi Laravel

- URL publik tetap sama (`/about`, `/portfolio/{slug}`, `/blog/{slug}`, `/contact`, `/feed.xml`), jadi SEO tidak hilang. Versi Inggris kini punya URL sendiri: `/en/...`.
- `/berita/*` dan `/sitemap.xml` diarahkan (301) lewat `static/_redirects`. Sitemap baru ada di `/sitemap-index.xml`.
- Fitur yang dihapus karena butuh server: admin CMS, login, form kontak (diganti tombol email/WhatsApp), penghitung views, audit log, dan monitoring.
- `scripts/export-seeders.php` adalah alat sekali pakai untuk mengekspor data seeder Laravel ke `src/data/`. Setelah itu, edit JSON-nya langsung.
