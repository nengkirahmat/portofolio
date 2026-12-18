# Rencana desain: Portofolio Nengki Rahmad

Rencana singkat sesuai bagian 7 brief. Ditulis sebelum membangun, lalu ditinjau ulang terhadap brief.

## Palet (token Tailwind)

| Token | Hex | Dipakai untuk |
|---|---|---|
| `embun` | `#F2F6F1` | Latar halaman |
| `lumut` | `#12372A` | Teks utama, permukaan gelap kecil |
| `lumut-redup` | `#436156` | Teks sekunder (campuran 78% lumut di atas embun) |
| `kaca` | `#4FB8A2` | Garis dan simpul jaringan, penanda garis waktu. Tidak dipakai untuk teks di latar terang |
| `fajar` | `#FF8A3D` | Satu-satunya sinyal: simpul aktif dan tombol kontak. Tidak dipakai untuk teks |
| `kabut` | `#C9D6D0` | Garis pemisah dan batas |
| `malam` | `#0B211B` | Band kontak, teks di atas tombol Fajar |

Kontras yang dihitung (WCAG):

- Lumut di atas Embun 11,98:1, Lumut redup di atas Embun 6,24:1
- Embun di atas Malam 15,41:1
- Malam di atas Fajar (teks tombol) 7,18:1
- Kaca di atas Embun hanya 2,21:1, karena itu Kaca tidak pernah dipakai untuk teks di latar terang
- Fajar di atas Embun hanya 2,15:1, karena itu Fajar hanya untuk isian tombol dan simpul, tidak untuk teks

## Tipografi

- Judul: Unbounded 600, di-host sendiri lewat `@fontsource`, fallback `"Arial Black", "Helvetica Neue", Arial, sans-serif`.
- Isi: Figtree 400 dan 500, di-host sendiri, fallback `"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif`.
- Skala: nama di hero `clamp(2.75rem, 11vw, 7.5rem)`, judul bagian `clamp(1.5rem, 4vw, 2.25rem)`, isi 1.0625rem, keterangan 0.9375rem.
- Panjang baris isi dibatasi `max-width: 68ch`.

## Wireframe

Desktop (lebar di atas 1024 px):

```
+----------------------------------------------------------------+
|  NENGKI                                                        |
|  RAHMAD          (nama sangat besar, Unbounded)                |
|  Web Programmer, pengembang aplikasi web dan Android ...      |
|  Membangun sistem informasi untuk pemerintah daerah, ...      |
|  [ Hubungi ]   Kabupaten Solok, Sumatera Barat                 |
|                                                                |
|   (satu source code) ---- (Dinas) -------\                     |
|            \-------- (Kecamatan) --------- [ponsel Kaba Solok] |
|             \------- (Puskesmas) --------/                     |
|  ~~~~~ perbukitan berlapis, cahaya pagi ~~~~~~~~~~~~~~~~~~~~~~ |
|  Keterangan simpul aktif: satu kalimat                         |
|  > Baca diagram sebagai teks                                   |
+----------------------------------------------------------------+
| Tentang     | ringkasan profil                                  |
|             | Peran AI dalam pekerjaan (dua kalimat dari data)  |
+----------------------------------------------------------------+
| Pengalaman  | 2025 o  Diskominfo Kab. Solok, Juli 2025 sampai   |
|             |      |  sekarang, 5 poin                          |
|             | 2018 o  Diskominfo Kota Solok, 2018 sampai 2021   |
+----------------------------------------------------------------+
| Sistem yang dibangun                                           |
|  Kabupaten Solok          |  +------------------------------+  |
|   > Website dinas, ...    |  | Panel detail (menempel)      |  |
|     Amanda                |  | nama, keterangan, instansi,  |  |
|     SIHADIR ...           |  | periode, teknologi bila ada  |  |
|  Kota Solok               |  +------------------------------+  |
|   Administrasi dan ...    |                                    |
|  Proyek client dan mandiri|                                    |
+----------------------------------------------------------------+
| Keahlian: lapisan dari yang dipakai sekarang (besar, tebal)    |
|           sampai pengalaman sebelumnya (kecil, redup)          |
+----------------------------------------------------------------+
| Pendidikan: satu baris                                         |
+================================================================+
| KONTAK (band Malam): email, WhatsApp, nomor                    |
+================================================================+
```

Ponsel (360 px): semua bagian satu kolom. Jaringan hero berubah tata letaknya menjadi vertikal (simpul pusat di atas, tiga simpul di tengah, ponsel Kaba Solok di bawah). Panel detail sistem muncul tepat di bawah butir yang dipilih.

## Tinjauan terhadap brief, dan yang diubah

Setelah draf pertama di atas dibaca ulang terhadap bagian 5.4 dan 5.6, beberapa hal terasa seperti portofolio generik dan diubah:

1. **Hero dua kolom (teks kiri, ilustrasi kanan) diganti menjadi panorama.** Pola dua kolom adalah templat portofolio paling umum. Sekarang nama besar berdiri di atas, lalu ilustrasi jaringan melebar penuh seperti lanskap, sehingga perbukitan dan jaringannya terasa seperti satu wilayah kabupaten.
2. **Keahlian sebagai deretan "chip" seragam diganti menjadi lapisan seperti garis kontur.** Lapisan teratas (yang dipakai sekarang) paling besar, lapisan terbawah (pengalaman sebelumnya) paling kecil dan redup. Hirarkinya membawa informasi: mana yang aktif dan mana yang sudah lama.
3. **Panel detail per kelompok diganti menjadi panel per sistem.** Daftar di kiri memperlihatkan semua nama sistem sekaligus (pengunjung bisa memindai dalam beberapa detik), panel kanan memberi keterangan yang memang ada di data. Butir yang tidak punya keterangan di data tidak diberi keterangan karangan; panel hanya menampilkan instansi, periode, dan kelompoknya.
4. **Label kecil berhuruf kapital di atas judul bagian dihapus.** Judul bagian langsung ditulis dengan Unbounded, tanpa nomor 01/02/03.
5. **Langit bergradien di hero diganti warna datar berlapis.** Cahaya pagi ditandai dengan lingkaran matahari datar berwarna Fajar pucat dan lapisan bukit dari gelap ke terang, bukan gradien hiasan.
6. **Gerak:** hanya denyut data di garis jaringan. Tidak ada animasi muncul per bagian, tidak ada transisi hover pada kartu. Dengan `prefers-reduced-motion`, denyut berhenti dan garis tampil utuh.
