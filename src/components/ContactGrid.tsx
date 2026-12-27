import { EnvelopeSimple } from '@/components/slab'
import { SERVICES } from '@/data/portfolio'
import { profile } from '@/data/profile'

/** Contact: what I can help with, and the email address to reach me. */
export default function ContactGrid() {
  return (
    <section className="pgrid cgrid" aria-labelledby="contact-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Contact</span>
        <h1 className="pgrid__title" id="contact-title">
          Let’s get <em>started</em>
        </h1>
        <p className="pgrid__lede">
          Have a story to tell, a page to run, or a draft that needs a second pair of eyes? Email me about it.
        </p>
      </header>

      <div className="home__glass cgrid__glass cgrid__glass--solo">
        {/* The dark plate: services and the email address. */}
        <aside className="cgrid__aside" aria-labelledby="contact-faq">
          <div className="cgrid__aside-head">
            <span className="cgrid__eyebrow">What I do</span>
            <h2 className="cgrid__aside-title" id="contact-faq">
              Four ways I can help.
              <br />
              <span>Pick one, or mix them.</span>
            </h2>
          </div>

          <ul className="cgrid__faqs" role="list">
            {SERVICES.map((sv) => (
              <li key={sv.index} className="cgrid__faq is-open">
                <div className="cgrid__faq-q">
                  <span className="cgrid__step-index" aria-hidden="true">{sv.index}</span>
                  <span className="cgrid__faq-text">{sv.title}</span>
                </div>
                <div className="cgrid__faq-a">
                  <p>{sv.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="cgrid__direct">
            <a className="cgrid__mail" href={`mailto:${profile.email}`}>
              <EnvelopeSimple size={16} weight="fill" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            {profile.socials.length > 0 && (
            <ul className="cgrid__socials" role="list">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a className="cgrid__social" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <img src={s.iconPath} alt="" loading="lazy" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>
        </aside>

      </div>
    </section>
  )
}
