import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, FilePdf, FolderOpen } from '@/components/slab'
import { ARTICLES, PHOTOSHOOT, PUBLICATIONS, SCRIPTS, THEATER_FOLDER, THEATER_STILLS, WORKS } from '@/data/portfolio'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'writing', label: 'Writing' },
  { id: 'articles', label: 'Articles' },
  { id: 'social', label: 'Social media' },
  { id: 'publications', label: 'Publications' },
  { id: 'theater', label: 'Theater' },
  { id: 'photoshoot', label: 'Photoshoot' },
] as const

const STILL_VIEWS = THEATER_STILLS.map((src, i) => ({
  src,
  alt: `Production still ${i + 1} of ${THEATER_STILLS.length}`,
}))

/** Stills shown before "Show all". */
const PREVIEW = 6

/**
 * Works. Filter chips (kept in the URL, so a filtered view can be shared),
 * compact cards for the written and social samples, then theater: stills that
 * open full size and the scripts, then the creative photoshoot. Content lives in src/data/portfolio.ts.
 */
export default function WorksGrid() {
  const [params, setParams] = useSearchParams()
  const type = FILTERS.find((f) => f.id === params.get('type'))?.id ?? 'all'
  // The newsletter is read right on this page, so it gets no card of its own.
  const newsletter = WORKS.find((w) => w.tag === 'Newsletter')
  const works = WORKS.filter((w) => w !== newsletter && (type === 'all' || w.category === type))
  const theater = type === 'all' || type === 'theater'

  const [allStills, setAllStills] = useState(false)
  const stills = allStills ? THEATER_STILLS : THEATER_STILLS.slice(0, PREVIEW)
  const shoot = type === 'all' || type === 'photoshoot'
  // Which gallery the viewer is stepping through, and where it is in it.
  const [view, setView] = useState({ list: STILL_VIEWS as { src: string; alt: string }[], i: 0 })
  const current = view.list[view.i]
  const viewer = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLUListElement>(null)
  // One swipe's worth: most of the visible row, so a frame carries over.
  const slide = (by: number) =>
    strip.current?.scrollBy({ left: by * strip.current.clientWidth * 0.8, behavior: 'smooth' })
  const show = (list: { src: string; alt: string }[], i: number) => {
    setView({ list, i })
    viewer.current?.showModal()
  }
  const step = (by: number) =>
    setView(({ list, i }) => ({ list, i: (i + by + list.length) % list.length }))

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

      {newsletter && (type === 'all' || type === 'writing') && (
        <section className="wk__mag" aria-labelledby="mag-title">
          <h2 className="wk__sub" id="mag-title">
            {newsletter.title}
          </h2>
          <p className="wk__note">Flip through it right here.</p>
          <iframe
            src={newsletter.href}
            title={`${newsletter.title}, interactive flipbook`}
            loading="lazy"
            allow="fullscreen; clipboard-write"
            allowFullScreen
          />
          <a className="wk__folder" href={newsletter.href} target="_blank" rel="noopener noreferrer">
            Open full screen
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </section>
      )}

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

      {(type === 'all' || type === 'articles') && (
        <section className="wk__theater" aria-labelledby="articles-title">
          <h2 className="wk__sub" id="articles-title">
            Articles
          </h2>
          <p className="wk__note">From my Substack.</p>
          <ul className="wk__articles" role="list">
            {ARTICLES.map((a) => (
              <li key={a.href}>
                <a href={a.href} target="_blank" rel="noopener noreferrer">
                  <span>{a.title}</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(type === 'all' || type === 'publications') && (
        <section className="wk__theater" aria-labelledby="pubs-title">
          <h2 className="wk__sub" id="pubs-title">
            Publication materials
          </h2>
          {PUBLICATIONS.map(({ group, items }) => (
            <div key={group}>
              <h3 className="wk__subsub">{group}</h3>
              <ul className="wk__pubs" role="list">
                {items.map((p, i) => (
                  <li key={p.src}>
                    <button type="button" onClick={() => show(items, i)}>
                      <img src={p.src} alt={`${p.alt}, view larger`} width={p.width} height={p.height} loading="lazy" decoding="async" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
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
                <button type="button" onClick={() => show(STILL_VIEWS, i)}>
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

      {shoot && (
        <section className="wk__theater" aria-labelledby="shoot-title">
          <div className="wk__row">
            <h2 className="wk__sub" id="shoot-title">
              Creative photoshoot
            </h2>
            <div className="wk__arrows">
              <button type="button" onClick={() => slide(-1)} aria-label="Scroll photos left">←</button>
              <button type="button" onClick={() => slide(1)} aria-label="Scroll photos right">→</button>
            </div>
          </div>
          <p className="wk__note">Communiverse: Unveil Your Destiny. Creative director: Carissa Consuelo.</p>
          <ul className="wk__shoot" role="list" ref={strip}>
            {PHOTOSHOOT.map((p, i) => (
              <li key={p.src}>
                <button type="button" onClick={() => show(PHOTOSHOOT, i)}>
                  <img
                    src={p.src}
                    alt={`${p.alt}, view larger`}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <dialog
        ref={viewer}
        className="wk__viewer"
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}
      >
        <img src={current.src} alt={current.alt} />
        <div className="wk__viewer-bar">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <span aria-live="polite">{view.i + 1} / {view.list.length}</span>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => viewer.current?.close()}>Close</button>
        </div>
      </dialog>
    </section>
  )
}
