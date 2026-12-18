import { useState } from 'react'
import { sistemDibangun, type AsalSistem, type KelompokSistem, type Sistem } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

type Terpilih = { sistem: Sistem; kelompok: KelompokSistem; asal: AsalSistem }

function cari(id: string): Terpilih {
  for (const asal of sistemDibangun.asal)
    for (const kelompok of asal.kelompok)
      for (const sistem of kelompok.sistem) if (sistem.id === id) return { sistem, kelompok, asal }
  const asal = sistemDibangun.asal[0]
  return { asal, kelompok: asal.kelompok[0], sistem: asal.kelompok[0].sistem[0] }
}

const ID_PANEL = 'panel-sistem'

function Panel({ t, inline }: { t: Terpilih; inline?: boolean }) {
  const { label } = sistemDibangun
  const baris: [string, string][] = []
  if (t.asal.instansi) baris.push([label.instansi, t.asal.instansi])
  if (t.asal.periode) baris.push([label.periode, t.asal.periode])
  if (t.kelompok.nama !== 'Proyek') baris.push([label.kelompok, t.kelompok.nama])
  else baris.push([label.kelompok, t.asal.judul])
  if (t.sistem.teknologi) baris.push([label.teknologi, t.sistem.teknologi])

  return (
    <div
      id={inline ? undefined : ID_PANEL}
      className={inline ? 'panel-sistem panel-sistem--inline' : 'panel-sistem'}
      aria-live={inline ? undefined : 'polite'}
    >
      <h4 className="font-judul text-xl leading-tight text-lumut md:text-2xl">{t.sistem.nama}</h4>
      {t.sistem.keterangan && <p className="mt-3 text-lumut">{t.sistem.keterangan}</p>}
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-[0.9375rem]">
        {baris.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-lumut-redup">{k}</dt>
            <dd className="text-lumut">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function SistemDibangun() {
  const lebar = useMediaQuery('(min-width: 1024px)')
  const [idTerpilih, setIdTerpilih] = useState<string>(sistemDibangun.asal[0].kelompok[0].sistem[0].id)
  const t = cari(idTerpilih)

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <div>
        <p className="mb-8 text-lumut-redup">{sistemDibangun.pengantar}</p>
        <div className="space-y-12">
          {sistemDibangun.asal.map((asal) => (
            <section key={asal.id} aria-labelledby={`asal-${asal.id}`}>
              <h3 id={`asal-${asal.id}`} className="font-judul text-lg text-lumut md:text-xl">
                {asal.judul}
              </h3>
              {asal.periode && <p className="mt-1 text-[0.9375rem] text-lumut-redup">{asal.periode}</p>}
              <div className="mt-5 space-y-6">
                {asal.kelompok.map((k) => (
                  <div key={k.id}>
                    {asal.kelompok.length > 1 && (
                      <h4 className="mb-2 border-b border-kabut pb-2 text-[0.9375rem] font-medium text-lumut-redup">
                        {k.nama}
                      </h4>
                    )}
                    <ul className="daftar-sistem">
                      {k.sistem.map((s) => {
                        const pilih = s.id === idTerpilih
                        return (
                          <li key={s.id}>
                            <button
                              type="button"
                              className="sistem-tombol"
                              aria-pressed={pilih}
                              aria-controls={lebar ? ID_PANEL : undefined}
                              onClick={() => setIdTerpilih(s.id)}
                            >
                              {s.nama}
                            </button>
                            {!lebar && pilih && <Panel t={t} inline />}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      {lebar && (
        <aside aria-label="Keterangan sistem terpilih" className="relative">
          <div className="sticky top-8">
            <Panel t={t} />
          </div>
        </aside>
      )}
    </div>
  )
}
