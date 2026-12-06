import '@/components/site/site.css'
import '../framework/framework.css'
import './rescue.css'
import { fontClasses } from '@/lib/fonts'
import { COPY, EMAIL, type Lang } from './copy'
import { CopyPrompt } from './copy-prompt'

export function RescuePage({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const start = '#comecar'

  return (
    <div className={`sx ${fontClasses}`} lang={t.htmlLang}>
      <header className="sx-header">
        <a href="#main" className="sx-skip">{lang === 'pt' ? 'Ir para o conteúdo' : 'Skip to content'}</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Main">
          <a href="#como-funciona">{t.nav.how}</a>
          <a href="#compromisso">{t.nav.commitment}</a>
          <a href="#valor">{t.nav.price}</a>
          <a href="#duvidas">{t.nav.faq}</a>
        </nav>
        <div className="sx-actions">
          <a href={t.other.href} className="sx-ghost" hrefLang={lang === 'pt' ? 'en' : 'pt-BR'}>{t.other.label}</a>
          <a href={start} className="sx-solid">{t.cta}</a>
        </div>
      </header>

      <main id="main">
        <section className="rs-hero band" aria-labelledby="rs-title">
          <div>
            <p className="rs-eyebrow">{t.hero.eyebrow}</p>
            <h1 id="rs-title">{t.hero.titleA}<em>{t.hero.titleB}</em></h1>
            <p className="rs-lead">{t.hero.text}</p>
            <div className="rs-ctas">
              <a className="sx-btn blue" href={start}>{t.cta}</a>
              <a className="sx-btn alt" href="#como-funciona">{t.hero.secondary}</a>
            </div>
          </div>
          <ul className="rs-rail">
            {t.hero.checks.map(c => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="rs-owner band" aria-labelledby="rs-owner">
          <img src="/brand/icaro-ai-brasil.webp" alt={t.owner.name} width={160} height={160} />
          <div>
            <p className="rs-eyebrow" id="rs-owner">{t.owner.eyebrow}</p>
            <p className="rs-owner-name">{t.owner.name}</p>
            <p className="rs-owner-role">{t.owner.role}</p>
            <p className="rs-owner-text">{t.owner.text}</p>
          </div>
        </section>

        <section className="rs-problem band" aria-labelledby="rs-problem">
          <div className="rs-head">
            <p className="rs-eyebrow">{t.problem.eyebrow}</p>
            <h2 id="rs-problem">{t.problem.title}</h2>
          </div>
          <ol className="rs-list">
            {t.problem.items.map(i => <li key={i}>{i}</li>)}
          </ol>
        </section>

        <section className="band" id="como-funciona" aria-labelledby="rs-how">
          <div className="rs-head">
            <p className="rs-eyebrow">{t.how.eyebrow}</p>
            <h2 id="rs-how">{t.how.title}</h2>
            <p>{t.how.text}</p>
          </div>
          <ol className="rs-steps">
            {t.how.steps.map(s => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <p className="rs-note">{t.how.note}</p>
        </section>

        <section className="rs-outcomes band" aria-labelledby="rs-outcomes">
          <div className="rs-head">
            <p className="rs-eyebrow">{t.outcomes.eyebrow}</p>
            <h2 id="rs-outcomes">{t.outcomes.title}</h2>
          </div>
          <div className="rs-cols">
            {t.outcomes.items.map(o => <div key={o.title}><h3>{o.title}</h3><p>{o.text}</p></div>)}
          </div>
        </section>

        <section className="rs-commit band" id="compromisso" aria-labelledby="rs-commit">
          <div className="rs-head">
            <p className="rs-eyebrow">{t.commitment.eyebrow}</p>
            <h2 id="rs-commit">{t.commitment.title}</h2>
            <p>{t.commitment.text}</p>
          </div>
          <div className="rs-points">
            {t.commitment.points.map(p => <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>)}
          </div>
        </section>

        <section className="band" id="valor" aria-labelledby="rs-price">
          <div className="rs-price">
            <p className="rs-eyebrow">{t.price.eyebrow}</p>
            <h2 id="rs-price">{t.price.title}</h2>
            {t.price.amount && (
              <>
                <p className="rs-amount">{t.price.amount}</p>
                <p className="rs-amount-note">{t.price.amountNote}</p>
              </>
            )}
            <p>{t.price.text}</p>
            <ul className="rs-checks">
              {t.price.items.map(i => <li key={i}>{i}</li>)}
            </ul>
            <a className="sx-btn blue" href={start}>{t.price.button}</a>
          </div>
        </section>

        <section className="rs-outcomes band" id="duvidas" aria-labelledby="rs-faq">
          <div className="rs-head">
            <p className="rs-eyebrow">{t.faq.eyebrow}</p>
            <h2 id="rs-faq">{t.faq.title}</h2>
          </div>
          <div className="rs-faq">
            {t.faq.items.map(f => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="rs-cta band" id="comecar" aria-labelledby="rs-cta">
          <h2 id="rs-cta">{t.start.titleA}{t.start.titleB}</h2>
          <p>{t.start.text}</p>
          <CopyPrompt prompt={t.start.prompt} label={t.start.label} copy={t.start.copy} copied={t.start.copied} />
          <p className="rs-fallback"><a href={t.price.href}>{t.start.fallback}</a></p>
        </section>
      </main>

      <footer className="rs-footer">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <nav aria-label="Footer">
          {t.footerLinks.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
        <p>© {new Date().getFullYear()} {t.footer}</p>
      </footer>
    </div>
  )
}
