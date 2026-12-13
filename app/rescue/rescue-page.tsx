import '@/components/site/site.css'
import '../framework/framework.css'
import './rescue.css'
import { fontClasses } from '@/lib/fonts'
import { COPY, EMAIL, type Lang } from './copy'
import { CopyPrompt } from './copy-prompt'

export function RescuePage({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const pt = lang === 'pt'
  const mail = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t.title)
  return <div className={`sx ${fontClasses}`} lang={pt ? 'pt-BR' : 'en'}>
    <header className="sx-header">
      <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
      <a className="sx-actions" href={pt ? '/rescue' : '/resgate'}>{pt ? 'English' : 'Português'}</a>
    </header>
    <main id="main">
      <section className="rs-hero band">
        <div>
          <h1>{t.title}</h1>
          <p className="rs-lead">{t.lead}</p>
          <div className="rs-ctas"><a className="sx-btn blue" href={mail}>{t.contact}</a></div>
        </div>
        <a href="https://asasvirtuais.dev"><img src="/brand/icaro-ai-brasil.webp" alt="Ícaro Capobianco" width={180} height={180} style={{borderRadius:'50%',objectFit:'cover'}} /></a>
      </section>
      <section className="band" id="como-funciona">
        <div className="rs-head"><h2>{t.how}</h2><p>{t.assessment}</p><p>{t.rewrite}</p><a href="/framework">asasvirtuais →</a></div>
      </section>
      <section className="band" id="compromisso">
        <div className="rs-head"><h2>{t.terms}</h2><p>{t.contract}</p><a href={mail}>{EMAIL}</a></div>
      </section>
      <section className="rs-cta band" id="comecar">
        <h2>{t.optional}</h2>
        <CopyPrompt prompt={t.prompt} label={t.label} copy={t.copy} copied={t.copied} />
      </section>
    </main>
  </div>
}
