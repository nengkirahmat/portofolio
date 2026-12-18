// =====================================================================
// SEMUA TEKS HALAMAN ADA DI BERKAS INI.
// Ubah teks di sini, lalu jalankan `npm run build`. Komponen tidak perlu
// disentuh untuk mengganti isi.
// =====================================================================

// ---------------------------------------------------------------------
// KONTAK: satu-satunya tempat email dan nomor HP disimpan.
// Untuk menyembunyikan nomor HP dari halaman publik, ganti nilai
// `telepon` menjadi null. Tombol WhatsApp dan nomornya ikut hilang.
// ---------------------------------------------------------------------
export const kontak: {
  email: string
  /** Nomor seperti ditulis untuk dibaca orang, atau null untuk menyembunyikan. */
  telepon: string | null
  /** Nomor dalam format internasional tanpa tanda +, dipakai untuk wa.me. */
  whatsappInternasional: string | null
} = {
  email: 'Nengkirahmat@gmail.com',
  telepon: '089636137032',
  whatsappInternasional: '6289636137032',
}

// ---------------------------------------------------------------------
// FOTO (opsional). Biarkan null bila belum ada foto: bagian foto tidak
// akan dirender sama sekali. Untuk menambah foto, taruh berkas WebP di
// folder `public/` (misalnya public/foto.webp), lalu isi:
//   foto = { src: 'foto.webp', alt: 'Foto Nengki Rahmad' }
// ---------------------------------------------------------------------
export const foto: { src: string; alt: string } | null = null

// ---------------------------------------------------------------------
// IDENTITAS
// ---------------------------------------------------------------------
export const identitas = {
  nama: 'Nengki Rahmad',
  namaBaris: ['Nengki', 'Rahmad'],
  jabatan: 'Web Programmer, pengembang aplikasi web dan Android untuk pemerintah daerah',
  domisili: 'Kabupaten Solok, Sumatera Barat',
}

export const hero = {
  kalimat:
    'Membangun sistem informasi untuk pemerintah daerah, dari website dinas sampai aplikasi Android.',
  tombol: 'Hubungi',
}

// ---------------------------------------------------------------------
// JARINGAN DI HERO
// Setiap simpul punya satu kalimat keterangan yang muncul saat simpul
// disentuh, diklik, difokus dengan keyboard, atau diarahkan kursor.
// ---------------------------------------------------------------------
export type SimpulId = 'pusat' | 'dinas' | 'kecamatan' | 'puskesmas' | 'kaba'

export const jaringan: {
  judul: string
  petunjuk: string
  ringkasan: string
  simpul: Record<SimpulId, { label: string; keterangan: string }>
} = {
  judul: 'Diagram: satu source code untuk website dinas, kecamatan, dan puskesmas, dihimpun di aplikasi Kaba Solok',
  petunjuk: 'Ketuk atau pilih salah satu simpul untuk membaca keterangannya.',
  ringkasan:
    'Satu source code yang sama menghidupkan website dinas, kecamatan, dan puskesmas di Kabupaten Solok. Aplikasi Android Kaba Solok menghimpun seluruh konten dari website-website itu dalam satu aplikasi.',
  simpul: {
    pusat: {
      label: 'satu source code',
      keterangan:
        'Satu source code yang sama dipakai untuk website seluruh dinas, kecamatan, dan puskesmas, sehingga perawatan dan pembaruannya terpusat.',
    },
    dinas: {
      label: 'Dinas',
      keterangan: 'Website dinas di Kabupaten Solok dibangun dari source code yang sama.',
    },
    kecamatan: {
      label: 'Kecamatan',
      keterangan: 'Website kecamatan di Kabupaten Solok berjalan di atas source code yang sama.',
    },
    puskesmas: {
      label: 'Puskesmas',
      keterangan: 'Website puskesmas di Kabupaten Solok juga memakai source code yang sama.',
    },
    kaba: {
      label: 'Kaba Solok',
      keterangan:
        'Aplikasi Android Kaba Solok menghimpun seluruh konten dari website dinas, kecamatan, dan puskesmas dalam satu aplikasi, dan telah dipublikasikan di Google Play Store.',
    },
  },
}

// ---------------------------------------------------------------------
// TENTANG
// ---------------------------------------------------------------------
export const tentang = {
  judul: 'Tentang',
  ringkasan:
    'Web programmer dengan pengalaman membangun sistem informasi untuk instansi pemerintah daerah di Kota Solok dan Kabupaten Solok. Saat ini mengembangkan aplikasi web dan Android dengan Laravel, React, TypeScript, dan Tailwind CSS, dengan AI sebagai alat bantu utama untuk mempercepat pengembangan.',
  aiJudul: 'Peran AI dalam pekerjaan',
  ai: [
    'Memanfaatkan AI sebagai alat bantu utama dalam pengembangan, sehingga pembuatan fitur dan perbaikan berjalan lebih cepat tanpa menulis seluruh kode secara manual.',
    'Menerjemahkan kebutuhan instansi menjadi arahan pengembangan yang jelas, serta memeriksa dan menguji hasilnya sebelum dipakai.',
  ],
}

// ---------------------------------------------------------------------
// PENGALAMAN (terbaru di atas)
// ---------------------------------------------------------------------
export type Pengalaman = {
  tahun: string
  jabatan: string
  instansi: string
  periode: string
  poin?: string[]
  paragraf?: string
  catatan?: string
}

export const pengalaman: { judul: string; daftar: Pengalaman[] } = {
  judul: 'Pengalaman',
  daftar: [
    {
      tahun: '2025',
      jabatan: 'Web Programmer',
      instansi: 'Dinas Komunikasi dan Informatika Kabupaten Solok',
      periode: 'Juli 2025 sampai sekarang',
      poin: [
        'Membangun website seluruh dinas, kecamatan, dan puskesmas di Kabupaten Solok dengan satu source code yang sama, sehingga perawatan dan pembaruannya terpusat.',
        'Mengembangkan aplikasi web dengan Laravel, React, TypeScript, dan Tailwind CSS, antara lain Amanda (aplikasi untuk PKK), SIHADIR (absensi kehadiran anggota DPRD dan arsip digital dokumen rapat) dan aplikasi Monitoring Dinas Pariwisata dan Kebudayaan.',
        'Mengembangkan aplikasi Android Kaba Solok yang menghimpun seluruh konten dari website dinas, kecamatan, dan puskesmas tersebut dalam satu aplikasi, dan telah dipublikasikan di Google Play Store.',
        'Memanfaatkan AI sebagai alat bantu utama dalam pengembangan, sehingga pembuatan fitur dan perbaikan berjalan lebih cepat tanpa menulis seluruh kode secara manual.',
        'Menerjemahkan kebutuhan instansi menjadi arahan pengembangan yang jelas, serta memeriksa dan menguji hasilnya sebelum dipakai.',
      ],
    },
    {
      tahun: '2018',
      jabatan: 'Web Programmer',
      instansi: 'Dinas Komunikasi dan Informatika Kota Solok',
      periode: '2018 sampai 2021',
      paragraf: 'Membangun dan mengembangkan sistem informasi pemerintahan berbasis web.',
      catatan: 'Daftar sistemnya, dikelompokkan per jenis, ada di bagian Sistem yang dibangun.',
    },
  ],
}

// ---------------------------------------------------------------------
// SISTEM YANG DIBANGUN
// `keterangan` hanya diisi bila data aslinya memang memberi keterangan.
// `teknologi` hanya diisi bila data aslinya menyebut teknologinya.
// ---------------------------------------------------------------------
export type Sistem = {
  id: string
  nama: string
  keterangan?: string
  teknologi?: string
}

export type KelompokSistem = {
  id: string
  nama: string
  sistem: Sistem[]
}

export type AsalSistem = {
  id: string
  judul: string
  instansi?: string
  periode?: string
  kelompok: KelompokSistem[]
}

const stackKabSolok = 'Laravel, React, TypeScript, dan Tailwind CSS'

export const sistemDibangun: {
  judul: string
  pengantar: string
  label: { instansi: string; periode: string; kelompok: string; teknologi: string }
  asal: AsalSistem[]
} = {
  judul: 'Sistem yang dibangun',
  pengantar: 'Pilih salah satu nama untuk melihat keterangannya.',
  label: {
    instansi: 'Instansi',
    periode: 'Periode',
    kelompok: 'Kelompok',
    teknologi: 'Teknologi',
  },
  asal: [
    {
      id: 'kab-solok',
      judul: 'Kabupaten Solok',
      instansi: 'Dinas Komunikasi dan Informatika Kabupaten Solok',
      periode: 'Juli 2025 sampai sekarang',
      kelompok: [
        {
          id: 'kab-website',
          nama: 'Website dan aplikasi Android',
          sistem: [
            {
              id: 'website-opd',
              nama: 'Website dinas, kecamatan, dan puskesmas',
              keterangan:
                'Website seluruh dinas, kecamatan, dan puskesmas di Kabupaten Solok dengan satu source code yang sama, sehingga perawatan dan pembaruannya terpusat.',
            },
            {
              id: 'kaba-solok',
              nama: 'Kaba Solok',
              keterangan:
                'Aplikasi Android yang menghimpun seluruh konten dari website dinas, kecamatan, dan puskesmas dalam satu aplikasi, dan telah dipublikasikan di Google Play Store.',
            },
          ],
        },
        {
          id: 'kab-aplikasi-web',
          nama: 'Aplikasi web',
          sistem: [
            { id: 'amanda', nama: 'Amanda', keterangan: 'Aplikasi untuk PKK.', teknologi: stackKabSolok },
            {
              id: 'sihadir',
              nama: 'SIHADIR',
              keterangan: 'Absensi kehadiran anggota DPRD dan arsip digital dokumen rapat.',
              teknologi: stackKabSolok,
            },
            {
              id: 'monitoring-parbud',
              nama: 'Aplikasi Monitoring Dinas Pariwisata dan Kebudayaan',
              teknologi: stackKabSolok,
            },
          ],
        },
      ],
    },
    {
      id: 'kota-solok',
      judul: 'Kota Solok',
      instansi: 'Dinas Komunikasi dan Informatika Kota Solok',
      periode: '2018 sampai 2021',
      kelompok: [
        {
          id: 'administrasi',
          nama: 'Administrasi dan persuratan',
          sistem: [
            { id: 'naskah-dinas', nama: 'Sistem Informasi Naskah Dinas' },
            { id: 'notulen-dprd', nama: 'Sistem Informasi Notulen Rapat DPRD Kota Solok' },
            {
              id: 'klop',
              nama: 'Konsultasi Online Pengawasan (KLOP)',
              keterangan: 'Dengan Tanda Tangan Elektronik.',
            },
            { id: 'kegiatan-pegawai', nama: 'Aplikasi Kegiatan Pegawai' },
          ],
        },
        {
          id: 'perencanaan',
          nama: 'Perencanaan dan data',
          sistem: [
            { id: 'simerak', nama: 'Sistem Informasi Monitoring Rencana Aksi (SIMERAK)' },
            { id: 'anjab-abk', nama: 'Aplikasi Anjab dan ABK' },
            { id: 'satu-data', nama: 'Portal Satu Data' },
            { id: 'e-klipping', nama: 'E-Klipping' },
          ],
        },
        {
          id: 'layanan-publik',
          nama: 'Layanan publik',
          sistem: [
            { id: 'bursa-kerja', nama: 'Bursa Kerja Online Kota Solok' },
            { id: 'lkm', nama: 'Aplikasi Lembaga Keuangan Mikro' },
            { id: 'tera-one', nama: 'Tera One' },
          ],
        },
        {
          id: 'hukum',
          nama: 'Penegakan hukum dan website instansi',
          sistem: [
            {
              id: 'leis',
              nama: 'Law Enforcer Integrated System',
              keterangan: 'Untuk Kejaksaan Negeri Solok.',
            },
            { id: 'web-kejari', nama: 'Website Kejaksaan Negeri Solok' },
            { id: 'web-tanjung-paku', nama: 'Website Kelurahan Tanjung Paku' },
          ],
        },
      ],
    },
    {
      id: 'mandiri',
      judul: 'Proyek client dan mandiri',
      kelompok: [
        {
          id: 'mandiri-daftar',
          nama: 'Proyek',
          sistem: [
            { id: 'zhuzhe', nama: 'Zhuzhe Store', keterangan: 'Aplikasi POS (point of sale).' },
            {
              id: 'ujian-aman',
              nama: 'Ujian Aman',
              keterangan:
                'Aplikasi Android pengunci layar agar peserta ujian tidak dapat keluar dari layar ujian.',
            },
            {
              id: 'pemeliharaan',
              nama: 'Perbaikan dan pemeliharaan aplikasi client',
              keterangan: 'Memperbaiki dan memelihara aplikasi-aplikasi milik client.',
            },
          ],
        },
      ],
    },
  ],
}

// ---------------------------------------------------------------------
// KEAHLIAN (urut dari yang dipakai sekarang ke pengalaman sebelumnya)
// ---------------------------------------------------------------------
export const keahlian: {
  judul: string
  lapisan: { nama: string; catatan?: string; isi: string[]; tingkat: 1 | 2 | 3 }[]
} = {
  judul: 'Keahlian',
  lapisan: [
    {
      nama: 'Saat ini',
      catatan: 'dikerjakan dengan bantuan AI',
      isi: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Android (Flutter)'],
      tingkat: 1,
    },
    { nama: 'Dasar web', isi: ['HTML', 'CSS', 'JavaScript'], tingkat: 2 },
    { nama: 'Database dan tools', isi: ['MySQL', 'Linux', 'Git/GitHub'], tingkat: 2 },
    {
      nama: 'Deployment dan operasional',
      isi: [
        'Pengelolaan aplikasi di server',
        'Publikasi dan pengelolaan aplikasi di Google Play Store',
      ],
      tingkat: 2,
    },
    {
      nama: 'Pengalaman sebelumnya',
      isi: ['CodeIgniter 3', 'jQuery', 'Ajax', 'Bootstrap'],
      tingkat: 3,
    },
  ],
}

// ---------------------------------------------------------------------
// PENDIDIKAN
// ---------------------------------------------------------------------
export const pendidikan = {
  judul: 'Pendidikan',
  daftar: [
    {
      gelar: 'D3 Manajemen Informatika dan Komputer',
      kampus: 'AMIK Boekittinggi, Bukittinggi',
      periode: '2012 sampai 2015',
    },
  ],
}

// ---------------------------------------------------------------------
// KONTAK (teks)
// ---------------------------------------------------------------------
export const kontakTeks = {
  judul: 'Hubungi Nengki',
  ajakan: 'Untuk pekerjaan, kerja sama dengan instansi, atau proyek aplikasi, kirim email atau pesan WhatsApp.',
  tombolEmail: 'Kirim email',
  tombolWhatsapp: 'Chat WhatsApp',
  labelEmail: 'Email',
  labelTelepon: 'HP/WhatsApp',
}

export const lewatiKeIsi = 'Langsung ke isi'
