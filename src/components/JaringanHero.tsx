import { useId, useState } from 'react'
import { jaringan, type SimpulId } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

type Titik = { x: number; y: number }

type TataLetak = {
  w: number
  h: number
  simpul: Record<SimpulId, Titik>
  /** Arah lengkung garis: mendatar (layar lebar) atau tegak (ponsel). */
  arah: 'datar' | 'tegak'
  bukit: { dasar: number; amp: number; fase: number; frek: number; warna: string }[]
  matahari: Titik & { r: number }
  sawahMulai: number
}

const TENGAH: SimpulId[] = ['dinas', 'kecamatan', 'puskesmas']

const LEBAR: TataLetak = {
  w: 1200,
  h: 540,
  arah: 'datar',
  simpul: {
    pusat: { x: 200, y: 215 },
    dinas: { x: 575, y: 105 },
    kecamatan: { x: 620, y: 225 },
    puskesmas: { x: 575, y: 345 },
    kaba: { x: 990, y: 215 },
  },
  matahari: { x: 860, y: 400, r: 74 },
  bukit: [
    { dasar: 410, amp: 34, fase: 0.6, frek: 1.4, warna: '#DCE6E0' },
    { dasar: 445, amp: 28, fase: 2.1, frek: 2.1, warna: '#C9D6D0' },
    { dasar: 478, amp: 22, fase: 4.0, frek: 1.7, warna: '#9FCDBF' },
    { dasar: 508, amp: 14, fase: 1.2, frek: 2.6, warna: '#4FB8A2' },
  ],
  sawahMulai: 512,
}

const TEGAK: TataLetak = {
  w: 400,
  h: 620,
  arah: 'tegak',
  simpul: {
    pusat: { x: 200, y: 62 },
    dinas: { x: 68, y: 230 },
    kecamatan: { x: 200, y: 272 },
    puskesmas: { x: 332, y: 230 },
    kaba: { x: 200, y: 432 },
  },
  matahari: { x: 300, y: 530, r: 44 },
  bukit: [
    { dasar: 518, amp: 20, fase: 0.6, frek: 1.1, warna: '#DCE6E0' },
    { dasar: 545, amp: 16, fase: 2.1, frek: 1.6, warna: '#C9D6D0' },
    { dasar: 570, amp: 13, fase: 4.0, frek: 1.3, warna: '#9FCDBF' },
    { dasar: 592, amp: 9, fase: 1.2, frek: 2.0, warna: '#4FB8A2' },
  ],
  sawahMulai: 596,
}

/** Siluet bukit dari jumlah dua gelombang sinus, ditutup sampai dasar gambar. */
function jalurBukit(w: number, h: number, b: TataLetak['bukit'][number]): string {
  const langkah = 24
  const titik: string[] = []
  for (let i = 0; i <= langkah; i++) {
    const x = (w / langkah) * i
    const t = (i / langkah) * Math.PI * 2
    const y = b.dasar - b.amp * Math.sin(t * b.frek + b.fase) - b.amp * 0.45 * Math.sin(t * b.frek * 2.3 + b.fase * 1.7)
    titik.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }
  // Kurva halus melewati titik-titik dengan segmen kuadratik di titik tengah.
  let d = `M0,${h} L${titik[0]}`
  for (let i = 1; i < titik.length - 1; i++) {
    const [x1, y1] = titik[i].split(',').map(Number)
    const [x2, y2] = titik[i + 1].split(',').map(Number)
    d += ` Q${x1},${y1} ${((x1 + x2) / 2).toFixed(1)},${((y1 + y2) / 2).toFixed(1)}`
  }
  d += ` L${titik[titik.length - 1]} L${w},${h} Z`
  return d
}

const kapital = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

function jalurGaris(a: Titik, b: Titik, arah: TataLetak['arah']): string {
  if (arah === 'datar') {
    const dx = (b.x - a.x) * 0.5
    return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`
  }
  const dy = (b.y - a.y) * 0.5
  return `M${a.x},${a.y} C${a.x},${a.y + dy} ${b.x},${b.y - dy} ${b.x},${b.y}`
}

export function JaringanHero() {
  const lebar = useMediaQuery('(min-width: 768px)')
  const L = lebar ? LEBAR : TEGAK
  const [sorot, setSorot] = useState<SimpulId | null>(null)
  const [dipilih, setDipilih] = useState<SimpulId | null>(null)
  const aktif = sorot ?? dipilih
  const uid = useId()
  const idKeterangan = `${uid}-keterangan`
  const idJudul = `${uid}-judul`
  const idDesk = `${uid}-desk`

  const garis: { dari: SimpulId; ke: SimpulId; tahap: number }[] = [
    ...TENGAH.map((ke, i) => ({ dari: 'pusat' as SimpulId, ke, tahap: i })),
    ...TENGAH.map((dari, i) => ({ dari, ke: 'kaba' as SimpulId, tahap: i + 3 })),
  ]

  const terhubung = (g: { dari: SimpulId; ke: SimpulId }) =>
    aktif !== null && (g.dari === aktif || g.ke === aktif || aktif === 'pusat' || aktif === 'kaba')

  const ponsel = { w: lebar ? 58 : 46, h: lebar ? 96 : 76 }

  return (
    <figure className="jaringan">
      <div
        className="relative mx-auto w-full"
        style={{ aspectRatio: `${L.w} / ${L.h}`, maxWidth: lebar ? undefined : '30rem' }}
      >
        <svg
          viewBox={`0 0 ${L.w} ${L.h}`}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-labelledby={`${idJudul} ${idDesk}`}
          focusable="false"
        >
          <title id={idJudul}>{jaringan.judul}</title>
          <desc id={idDesk}>{jaringan.ringkasan}</desc>

          {/* Cahaya pagi: matahari datar di balik bukit */}
          <circle cx={L.matahari.x} cy={L.matahari.y} r={L.matahari.r} fill="#FFE3CF" />

          {L.bukit.map((b, i) => (
            <path key={i} d={jalurBukit(L.w, L.h, b)} fill={b.warna} />
          ))}

          {/* Petak sawah di kaki bukit terdepan */}
          <g stroke="#F2F6F1" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
            {[0, 1, 2].map((i) => {
              const y = L.sawahMulai + i * (lebar ? 9 : 7)
              return (
                <path
                  key={i}
                  d={`M0,${y} Q${L.w * 0.25},${y - 6} ${L.w * 0.5},${y} T${L.w},${y}`}
                />
              )
            })}
          </g>

          {/* Garis jaringan */}
          <g fill="none" strokeLinecap="round">
            {garis.map((g) => {
              const d = jalurGaris(L.simpul[g.dari], L.simpul[g.ke], L.arah)
              const nyala = terhubung(g)
              return (
                <g key={`${g.dari}-${g.ke}`}>
                  <path
                    d={d}
                    stroke="#4FB8A2"
                    strokeWidth={nyala ? 3 : 2}
                    strokeOpacity={aktif === null || nyala ? 0.9 : 0.35}
                  />
                  <path
                    d={d}
                    className="denyut"
                    pathLength={100}
                    stroke="#12372A"
                    strokeWidth={3}
                    style={{ animationDelay: `${g.tahap < 3 ? g.tahap * 0.35 : 2.2 + (g.tahap - 3) * 0.35}s` }}
                  />
                </g>
              )
            })}
          </g>

          {/* Simpul */}
          {(Object.keys(L.simpul) as SimpulId[]).map((id) => {
            const p = L.simpul[id]
            const nyala = aktif === id
            if (id === 'kaba') {
              return (
                <g key={id}>
                  <rect
                    x={p.x - ponsel.w / 2}
                    y={p.y - ponsel.h / 2}
                    width={ponsel.w}
                    height={ponsel.h}
                    rx={10}
                    fill={nyala ? '#FF8A3D' : '#12372A'}
                  />
                  <rect
                    x={p.x - ponsel.w / 2 + 5}
                    y={p.y - ponsel.h / 2 + 10}
                    width={ponsel.w - 10}
                    height={ponsel.h - 22}
                    rx={3}
                    fill={nyala ? '#FFE3CF' : '#4FB8A2'}
                  />
                  {[0, 1, 2].map((i) => (
                    <rect
                      key={i}
                      x={p.x - ponsel.w / 2 + 10}
                      y={p.y - ponsel.h / 2 + 18 + i * (lebar ? 18 : 14)}
                      width={ponsel.w - 20}
                      height={lebar ? 10 : 8}
                      rx={2}
                      fill={nyala ? '#FF8A3D' : '#F2F6F1'}
                      fillOpacity={0.85}
                    />
                  ))}
                </g>
              )
            }
            const r = id === 'pusat' ? (lebar ? 22 : 18) : lebar ? 14 : 12
            return (
              <g key={id}>
                <circle cx={p.x} cy={p.y} r={r + 7} fill="#F2F6F1" stroke={nyala ? '#FF8A3D' : '#4FB8A2'} strokeWidth={2} />
                <circle cx={p.x} cy={p.y} r={r} fill={nyala ? '#FF8A3D' : id === 'pusat' ? '#12372A' : '#4FB8A2'} />
              </g>
            )
          })}
        </svg>

        {/* Tombol simpul di atas gambar: bisa diketuk, diklik, dan difokus keyboard */}
        {(Object.keys(L.simpul) as SimpulId[]).map((id) => {
          const p = L.simpul[id]
          const ukuran =
            id === 'kaba'
              ? { width: `${((ponsel.w + 16) / L.w) * 100}%`, height: `${((ponsel.h + 12) / L.h) * 100}%` }
              : undefined
          return (
            <button
              key={id}
              type="button"
              className="simpul-tombol"
              data-aktif={aktif === id || undefined}
              data-pusat={id === 'pusat' || undefined}
              data-ponsel={id === 'kaba' || undefined}
              style={{ left: `${(p.x / L.w) * 100}%`, top: `${(p.y / L.h) * 100}%`, ...ukuran }}
              aria-pressed={dipilih === id}
              aria-describedby={idKeterangan}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setSorot(id)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setSorot(null)}
              onFocus={() => setSorot(id)}
              onBlur={() => setSorot(null)}
              onClick={() => setDipilih(id)}
            >
              <span className="simpul-label">{jaringan.simpul[id].label}</span>
            </button>
          )
        })}
      </div>

      <figcaption className="mx-auto mt-4 max-w-[68ch] px-5 md:px-0">
        <p id={idKeterangan} aria-live="polite" className="min-h-[3lh] text-[0.9375rem] text-lumut md:min-h-[2lh]">
          {aktif ? (
            <>
              <strong className="font-medium">{kapital(jaringan.simpul[aktif].label)}.</strong>{' '}
              {jaringan.simpul[aktif].keterangan}
            </>
          ) : (
            <span className="text-lumut-redup">{jaringan.petunjuk}</span>
          )}
        </p>
        <details className="teks-diagram mt-2">
          <summary>Baca diagram sebagai teks</summary>
          <p className="mt-3">{jaringan.ringkasan}</p>
          <ul className="mt-3 space-y-2">
            {(Object.keys(jaringan.simpul) as SimpulId[]).map((id) => (
              <li key={id}>
                <strong className="font-medium">{kapital(jaringan.simpul[id].label)}:</strong> {jaringan.simpul[id].keterangan}
              </li>
            ))}
          </ul>
        </details>
      </figcaption>
    </figure>
  )
}
