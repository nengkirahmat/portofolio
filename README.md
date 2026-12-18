# Portofolio Nengki Rahmad

Website portofolio satu halaman, dibuat dengan Vite, React, TypeScript, dan Tailwind CSS. Situs statis tanpa backend; kontak lewat `mailto:` dan WhatsApp.

## Mengubah isi

Semua teks ada di satu berkas: [`src/data/content.ts`](src/data/content.ts).

- **Kontak:** objek `kontak` di bagian paling atas. Untuk menyembunyikan nomor HP dari halaman publik, ubah `telepon` dan `whatsappInternasional` menjadi `null`. Tombol WhatsApp dan nomornya ikut hilang.
- **Foto (opsional):** taruh foto WebP di `public/` (misalnya `public/foto.webp`), lalu isi `foto = { src: 'foto.webp', alt: 'Foto Nengki Rahmad' }`. Bila `null`, bagian foto tidak dirender sama sekali.
- **Sistem yang dibangun:** daftar `sistemDibangun`. Isi `keterangan` dan `teknologi` hanya bila memang ada datanya.
- **Keterangan simpul di hero:** objek `jaringan`.

Gambar pratinjau tautan (`public/og-image.png`) dan alamat `og:url` di `index.html` perlu disesuaikan bila alamat situs berubah.

## Menjalankan dan build

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev      # server lokal di http://localhost:5173
npm run build    # hasil di folder dist/
npm run preview  # melihat hasil build
```

## Deploy

**GitHub Pages (sudah disiapkan):** workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) membangun dan menerbitkan situs setiap ada push ke `main`. Aktifkan sekali di **Settings > Pages > Build and deployment > Source: GitHub Actions**. Di akun GitHub gratis, Pages hanya tersedia untuk repositori publik.

**Hosting statis lain** (Netlify, Vercel, Cloudflare Pages, atau server sendiri): jalankan `npm run build`, lalu unggah isi folder `dist/`. Konfigurasi `base: './'` di `vite.config.ts` membuat hasil build bisa dibuka dari akar domain maupun dari subfolder.

## Catatan teknis

- Font Unbounded (judul) dan Figtree (isi) di-host sendiri lewat paket `@fontsource`, hanya subset latin.
- Satu-satunya gerak otomatis adalah denyut data di jaringan hero. Dengan `prefers-reduced-motion`, denyut berhenti dan hero tampil statis.
- Rencana desain dan alasan perubahannya ada di [`docs/rencana-desain.md`](docs/rencana-desain.md).
