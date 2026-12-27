import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@/components/slab'
import { profile } from '@/data/profile'
import { useIsPhone } from '@/hooks/useMediaQuery'

/** What I do, one line each. Every row opens the matching work. */
const DOES = [
  { verb: 'Write', what: 'Features, newsletters, web copy and captions', to: '/works?type=writing' },
  { verb: 'Plan', what: 'Content calendars, campaigns and community', to: '/works?type=social' },
  { verb: 'Edit', what: 'Proofreading, line edits and one consistent voice', to: '/services' },
  { verb: 'Stage', what: 'Scripts, direction and theater production', to: '/works?type=theater' },
]

/**
 * Home: a direct introduction and four ways in. The headline carries an
 * editor's mark (a struck-out phrase and its correction).
 */
export default function Home() {
  const phone = useIsPhone()

  return (
    <section className="hm" aria-labelledby="home-title">
      {phone && (
        <div className="hm__id">
          <img src={profile.avatarSrc} alt="" width={44} height={44} />
          <span>
            <b>{profile.name}</b>
            {profile.location}
          </span>
        </div>
      )}

      <div className="hm__intro">
        <p className="hm__eyebrow">
          Hi, I’m {profile.firstName}. {profile.handle}.
        </p>
        <h1 className="hm__title" id="home-title">
          I write words people <del>scroll past</del> <ins>stop to read.</ins>
        </h1>
        <p className="hm__lede">
          I edit like a journalist, plan like a producer, and keep your pages consistent and alive.
        </p>
        <div className="hm__actions">
          <Link className="hm__btn hm__btn--main" to="/works">
            See my work
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </Link>
          <Link className="hm__btn" to="/contact">
            Work with me
          </Link>
        </div>
      </div>

      <nav className="hm__does" aria-label="What I do">
        <ul role="list">
          {DOES.map((d) => (
            <li key={d.verb}>
              <Link to={d.to}>
                <span className="hm__verb">{d.verb}</span>
                <span className="hm__what">{d.what}</span>
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="hm__more">
          <Link to="/experience">Experience</Link>
          <Link to="/about">About me</Link>
        </p>
      </nav>
    </section>
  )
}
