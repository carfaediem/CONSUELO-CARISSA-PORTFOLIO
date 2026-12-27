import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, FilePdf, FolderOpen } from '@/components/slab'
import { SCRIPTS, THEATER_FOLDER, THEATER_STILLS, WORKS } from '@/data/portfolio'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'writing', label: 'Writing' },
  { id: 'social', label: 'Social media' },
  { id: 'theater', label: 'Theater' },
] as const

/** Stills shown before "Show all". */
const PREVIEW = 6

/**
 * Works. Filter chips (kept in the URL, so a filtered view can be shared),
 * compact cards for the written and social samples, then theater: stills that
 * open full size, and the scripts. Content lives in src/data/portfolio.ts.
 */
export default function WorksGrid() {
  const [params, setParams] = useSearchParams()
  const type = FILTERS.find((f) => f.id === params.get('type'))?.id ?? 'all'
  const works = WORKS.filter((w) => type === 'all' || w.category === type)
  const theater = type === 'all' || type === 'theater'

  const [allStills, setAllStills] = useState(false)
  const stills = allStills ? THEATER_STILLS : THEATER_STILLS.slice(0, PREVIEW)
  const [open, setOpen] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const show = (i: number) => {
    setOpen(i)
    viewer.current?.showModal()
  }
  const step = (by: number) =>
    setOpen((i) => (i + by + THEATER_STILLS.length) % THEATER_STILLS.length)

  return (
    <section className="wk" aria-labelledby="works-title">
      <header className="wk__head">
        <h1 className="wk__title" id="works-title">
          Selected <em>work</em>
        </h1>
        <div className="wk__filters" role="group" aria-label="Filter work">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={type === f.id}
              onClick={() => setParams(f.id === 'all' ? {} : { type: f.id }, { replace: true })}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {works.length > 0 && (
        <ul className="wk__grid" role="list">
          {works.map((w) => (
            <li key={w.title}>
              <a className="wk__card" href={w.href} target="_blank" rel="noopener noreferrer">
                <span className="wk__cover" aria-hidden="true">
                  {w.tag}
                </span>
                <span className="wk__text">
                  <span className="wk__name">{w.title}</span>
                  <span className="wk__body">{w.body}</span>
                  <span className="wk__go">
                    {w.kind === 'Flipbook' ? 'Read the flipbook' : 'View on Google Drive'}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {theater && (
        <section className="wk__theater" aria-labelledby="stage-title">
          <h2 className="wk__sub" id="stage-title">
            Theater
          </h2>
          <p className="wk__note">Scripts and stills from the productions behind the writing.</p>

          <ul className="wk__stills" role="list" aria-label="Production stills">
            {stills.map((src, i) => (
              <li key={src}>
                <button type="button" onClick={() => show(i)}>
                  <img
                    src={src}
                    alt={`Production still ${i + 1} of ${THEATER_STILLS.length}, view larger`}
                    width={1400}
                    height={933}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="wk__toggle" onClick={() => setAllStills((v) => !v)}>
            {allStills ? 'Show fewer' : `Show all ${THEATER_STILLS.length} photos`}
          </button>

          <h3 className="wk__subsub">Scripts</h3>
          <ul className="wk__scripts" role="list">
            {SCRIPTS.map((s) => (
              <li key={s.title}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <FilePdf size={18} weight="duotone" aria-hidden="true" />
                  <span>{s.title}</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="wk__folder" href={THEATER_FOLDER} target="_blank" rel="noopener noreferrer">
            <FolderOpen size={16} weight="duotone" aria-hidden="true" />
            Open the full Drive folder
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </section>
      )}

      <dialog
        ref={viewer}
        className="wk__viewer"
        aria-label="Production still"
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <img src={THEATER_STILLS[open]} alt={`Production still ${open + 1} of ${THEATER_STILLS.length}`} />
        <div className="wk__viewer-bar">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <span aria-live="polite">{open + 1} / {THEATER_STILLS.length}</span>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => viewer.current?.close()}>Close</button>
        </div>
      </dialog>
    </section>
  )
}
