import type { ReactNode } from 'react'
import {
  foto,
  hero,
  identitas,
  keahlian,
  kontak,
  kontakTeks,
  lewatiKeIsi,
  pendidikan,
  pengalaman,
  sistemDibangun,
  tentang,
} from './data/content'
import { JaringanHero } from './components/JaringanHero'
import { SistemDibangun } from './components/SistemDibangun'

function Bagian({ id, judul, children }: { id: string; judul: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`} className="bagian">
      <div className="wadah grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
        <h2 id={`${id}-judul`} className="judul-bagian">
          {judul}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

function Hero() {
  return (
    <header className="pt-10 md:pt-16">
      <div className="wadah">
        <h1 className="nama">
          <span className="block">{identitas.namaBaris[0]}</span>{' '}
          <span className="nama-baris-2 block">{identitas.namaBaris[1]}</span>
        </h1>
        <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="max-w-[60ch]">
            <p className="text-lg font-medium text-lumut md:text-xl">{identitas.jabatan}</p>
            <p className="mt-3 text-lumut-redup md:text-lg">{hero.kalimat}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#kontak" className="tombol-fajar">
              {hero.tombol}
            </a>
            <span className="text-[0.9375rem] text-lumut-redup">{identitas.domisili}</span>
          </div>
        </div>
      </div>
      <div className="mt-8 md:mt-10 lg:px-6">
        <div className="mx-auto max-w-[84rem]">
          <JaringanHero />
        </div>
      </div>
    </header>
  )
}

function Tentang() {
  return (
    <Bagian id="tentang" judul={tentang.judul}>
      <div className={foto ? 'grid gap-8 md:grid-cols-[minmax(0,1fr)_12rem]' : undefined}>
        <div className="max-w-[68ch]">
          <p className="text-lg text-lumut">{tentang.ringkasan}</p>
          <div className="mt-8 border-l-4 border-kaca pl-5">
            <h3 className="font-medium text-lumut">{tentang.aiJudul}</h3>
            {tentang.ai.map((t) => (
              <p key={t} className="mt-2 text-lumut">
                {t}
              </p>
            ))}
          </div>
        </div>
        {foto && (
          <img
            src={foto.src}
            alt={foto.alt}
            width={192}
            height={240}
            loading="lazy"
            className="h-60 w-48 rounded-sm object-cover"
          />
        )}
      </div>
    </Bagian>
  )
}

function Pengalaman() {
  return (
    <Bagian id="pengalaman" judul={pengalaman.judul}>
      <ol className="garis-waktu">
        {pengalaman.daftar.map((p) => (
          <li key={p.instansi} className="garis-waktu-butir">
            <span className="garis-waktu-tahun font-judul" aria-hidden="true">
              {p.tahun}
            </span>
            <div className="max-w-[68ch]">
              <h3 className="text-xl font-medium text-lumut">
                {p.jabatan}, {p.instansi}
              </h3>
              <p className="mt-1 text-[0.9375rem] text-lumut-redup">{p.periode}</p>
              {p.poin && (
                <ul className="poin mt-4 space-y-3">
                  {p.poin.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {p.paragraf && <p className="mt-4 text-lumut">{p.paragraf}</p>}
              {p.catatan && (
                <p className="mt-2 text-[0.9375rem] text-lumut-redup">
                  <a className="tautan" href="#sistem">
                    {p.catatan}
                  </a>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Bagian>
  )
}

function Keahlian() {
  return (
    <Bagian id="keahlian" judul={keahlian.judul}>
      <dl className="lapisan">
        {keahlian.lapisan.map((l) => (
          <div key={l.nama} className="lapisan-baris" data-tingkat={l.tingkat}>
            <dt>
              <span className="font-medium text-lumut">{l.nama}</span>
              {l.catatan && <span className="block text-[0.9375rem] text-lumut-redup">{l.catatan}</span>}
            </dt>
            <dd>
              <ul className="lapisan-isi">
                {l.isi.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Bagian>
  )
}

function Pendidikan() {
  return (
    <Bagian id="pendidikan" judul={pendidikan.judul}>
      {pendidikan.daftar.map((p) => (
        <div key={p.gelar}>
          <h3 className="text-xl font-medium text-lumut">{p.gelar}</h3>
          <p className="mt-1 text-lumut">{p.kampus}</p>
          <p className="mt-1 text-[0.9375rem] text-lumut-redup">{p.periode}</p>
        </div>
      ))}
    </Bagian>
  )
}

function Kontak() {
  const wa = kontak.telepon && kontak.whatsappInternasional
  return (
    <footer id="kontak" aria-labelledby="kontak-judul" className="bg-malam text-embun">
      <div className="wadah py-16 md:py-24">
        <h2 id="kontak-judul" className="font-judul text-3xl leading-tight md:text-5xl">
          {kontakTeks.judul}
        </h2>
        <p className="mt-4 max-w-[60ch] text-embun-redup md:text-lg">{kontakTeks.ajakan}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={`mailto:${kontak.email}`} className="tombol-fajar">
            {kontakTeks.tombolEmail}
          </a>
          {wa && (
            <a
              href={`https://wa.me/${kontak.whatsappInternasional}`}
              className="tombol-garis"
              target="_blank"
              rel="noopener noreferrer"
            >
              {kontakTeks.tombolWhatsapp}
            </a>
          )}
        </div>
        <dl className="mt-10 grid gap-x-10 gap-y-4 border-t border-embun/20 pt-8 sm:grid-cols-[auto_auto] sm:justify-start">
          <div>
            <dt className="text-[0.9375rem] text-embun-redup">{kontakTeks.labelEmail}</dt>
            <dd className="mt-1 break-all text-lg">{kontak.email}</dd>
          </div>
          {kontak.telepon && (
            <div>
              <dt className="text-[0.9375rem] text-embun-redup">{kontakTeks.labelTelepon}</dt>
              <dd className="mt-1 text-lg">{kontak.telepon}</dd>
            </div>
          )}
        </dl>
        <p className="mt-12 text-[0.9375rem] text-embun-redup">
          {identitas.nama}, {identitas.domisili}
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a href="#isi" className="lewati">
        {lewatiKeIsi}
      </a>
      <Hero />
      <main id="isi" tabIndex={-1}>
        <Tentang />
        <Pengalaman />
        <section id="sistem" aria-labelledby="sistem-judul" className="bagian">
          <div className="wadah">
            <h2 id="sistem-judul" className="judul-bagian mb-6">
              {sistemDibangun.judul}
            </h2>
            <SistemDibangun />
          </div>
        </section>
        <Keahlian />
        <Pendidikan />
      </main>
      <Kontak />
    </>
  )
}
