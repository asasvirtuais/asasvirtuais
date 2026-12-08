import type { Metadata } from 'next'
import '@/components/site/site.css'
import '../framework/framework.css'
import '../rescue/rescue.css'
import './mvp.css'
import { fontClasses } from '@/lib/fonts'

const EMAIL = 'icaro@asasvirtuais.dev'
const title = 'MVP in 10 days — Private Builds by Asas Virtuais'
const description =
  'A complete, working SaaS in two one-week sprints, built privately for one founder at a time. Authentication, payments, landing page, tests and a year of support, for US$10,000.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://asasvirtuais.com/mvp-in-10-days' },
  openGraph: { title, description, url: 'https://asasvirtuais.com/mvp-in-10-days', siteName: 'Asas Virtuais', type: 'website', images: [{ url: '/og/asasvirtuais-com.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/asasvirtuais-com.png'] },
}

const mail = (subject: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Hi Icaro,\n\nI would like to talk about a Private Build.\n\nWhat I want to build:\n\nWho it is for:\n\nWhere I am today:\n\n')}`

const included = [
  ['Working, complete product', 'Not a prototype and not 80 percent. Every screen, rule and flow you describe works end to end, deployed and ready for real customers.'],
  ['Payments', 'Stripe subscriptions, one-time charges, trials, coupons, invoices and a customer billing portal, so people can subscribe, pay and cancel on their own.'],
  ['User accounts', 'Sign-up and sign-in with email, Google and other social providers, password recovery, roles, teams and per-customer data separation when the product needs it.'],
  ['Landing page', 'A fast, clear public page for the product, with pricing, SEO basics, tag manager, analytics and tracking set up, so you can start selling the day it ships.'],
  ['Your business logic', 'The rules that make your product yours, written down and built. Any custom feature you ask for is welcome once it passes our review, including demanding ones such as audio, real-time and AI features.'],
  ['Tests where they matter', 'Automated tests on the critical paths (money, access, your core rules) and on every bug we fix, so the same mistake never returns.'],
]

const integrations = [
  'Stripe', 'Google sign-in', 'Transactional email (Resend, Postmark, SendGrid)', 'File and image uploads',
  'OpenAI and Anthropic', 'Audio and speech', 'Google Calendar', 'Slack and Discord', 'Notion and Airtable',
  'HubSpot', 'Twilio SMS and WhatsApp', 'Webhooks and public APIs', 'Analytics (PostHog, Plausible)', 'Maps',
]

const sprints = [
  ['Sprint one', 'Days 1 to 5', 'The whole map of your app gets built in the first week: accounts, payments, your data, your business rules and every screen the product needs. On day five you open the complete working product and use it.'],
  ['Sprint two', 'Days 6 to 10', 'The second week is for everything that takes a product from working to polished: advanced features, interface refinement, the landing page, tag manager, analytics and tracking, and the other finishing touches. On day ten it is live.'],
]

const tiers = [
  {
    name: 'Private Build', price: 'US$10,000', note: 'per project',
    text: 'The complete product, in ten business days.',
    items: ['Complete SaaS MVP in two weekly sprints', 'Payments, accounts, landing page and the integrations you need', 'Your custom features, after our review', 'Tests on critical paths', '6 months to add anything you want', '12 months of bug fixes', 'Full source code, yours from day one'],
    cta: 'Request a Private Build',
  },
  {
    name: 'Private Build Reserve', price: 'US$18,000', note: 'per project', featured: true,
    text: 'For products with heavier engineering behind them.',
    items: ['Everything in Private Build', 'Advanced features: audio, real-time, AI workflows, multi-tenant organisations', 'Up to six integrations of your choice, instead of the standard set', 'A working session with the engineer every day of the build', 'Priority scheduling: your build starts first', '12 months to add anything you want, on top of the 12 months of bug fixes'],
    cta: 'Request a Reserve build',
  },
  {
    name: 'Private Office', price: 'By invitation', note: 'from US$30,000',
    text: 'For founders building more than one product.',
    items: ['Several products or a platform with its own ecosystem', 'The same engineer on call to you across the whole year', 'Delivery plan and timeline agreed with you before we start', 'Terms written for your case'],
    cta: 'Ask about Private Office',
  },
]

const faq = [
  ['Is it really complete in two weeks?', 'Yes. We agree the scope with you before we start, and we only accept what we are sure we can finish in the ten business days. If something does not fit, we say so on day one, not on day nine.'],
  ['What if my idea is not a typical SaaS?', 'We build web products: anything that runs in a browser and the servers and services behind it. If a request depends on something that is not web technology, such as native hardware, an unusual device or an integration outside the web, we reserve the right to decline that part, and we tell you at the start.'],
  ['What does the support cover?', 'For six months you can ask us to add anything you want to the product. For twelve months we fix any bug that appears. Support runs under the written agreement we sign with you.'],
  ['Who pays for hosting and third-party services?', 'You do, directly to the providers: hosting, domains, Stripe fees, email and AI usage. Everything is set up in your own accounts, so you own and control it all.'],
  ['Do I own the code?', 'Yes. The full source code, the accounts and the data belong to you from the first day.'],
  ['What happens after the support period?', 'The product is built to be easy to keep growing, with or without us. If you want us to stay, we can talk about continuing, and if you do not, you leave with everything you need.'],
  ['Why do you take only a few builds at a time?', 'Because each build gets one engineer\'s full attention for two weeks. We keep the number small so that every client gets that.'],
]

export default function Page() {
  const start = '#begin'
  return (
    <div className={`sx ${fontClasses}`} lang="en">
      <header className="sx-header">
        <a href="#main" className="sx-skip">Skip to content</a>
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> asasvirtuais</a>
        <nav className="sx-nav" aria-label="Main">
          <a href="#delivery">Delivery</a>
          <a href="#included">What is included</a>
          <a href="#tiers">Private Builds</a>
          <a href="#faq">Questions</a>
        </nav>
        <div className="sx-actions">
          <a href={start} className="sx-solid">Request a build</a>
        </div>
      </header>

      <main id="main">
        <section className="mv-hero band" aria-labelledby="mv-title">
          <p className="rs-eyebrow">Private Builds</p>
          <h1 id="mv-title">MVP in <em>10 days.</em></h1>
          <p className="mv-lead">Your product, complete and working, in two weeks. Built privately for one founder at a time, by one senior engineer who gives it full attention, from the first conversation to the day it goes live.</p>
          <div className="rs-ctas">
            <a className="sx-btn blue" href={start}>Request a Private Build</a>
            <a className="sx-btn alt" href="#tiers">See the tiers</a>
          </div>
          <dl className="mv-figures">
            <div><dt>10</dt><dd>business days, in two weekly sprints</dd></div>
            <div><dt>6 mo</dt><dd>to add anything you want</dd></div>
            <div><dt>12 mo</dt><dd>of bug fixes</dd></div>
          </dl>
        </section>

        <section className="band" id="delivery" aria-labelledby="mv-delivery">
          <div className="rs-head">
            <p className="rs-eyebrow">How it is delivered</p>
            <h2 id="mv-delivery">Two sprints. One finished product.</h2>
            <p>You see the real, complete product at the end of the first week, not a plan and not a mockup. The second week goes entirely to refinement and the extras that make it ready to launch.</p>
          </div>
          <ol className="mv-sprints">
            {sprints.map(([n, d, t]) => (
              <li key={n}><span className="mv-days">{d}</span><h3>{n}</h3><p>{t}</p></li>
            ))}
          </ol>
        </section>

        <section className="rs-outcomes band" id="included" aria-labelledby="mv-included">
          <div className="rs-head">
            <p className="rs-eyebrow">What is included</p>
            <h2 id="mv-included">Everything the product needs to launch. Nothing left for later.</h2>
          </div>
          <div className="mv-grid">
            {included.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}
          </div>
        </section>

        <section className="band" aria-labelledby="mv-int">
          <div className="rs-head">
            <p className="rs-eyebrow">Integrations</p>
            <h2 id="mv-int">The services founders ask for most.</h2>
            <p>These are the ones we connect most often. If your product needs another web service, bring it to the first conversation.</p>
          </div>
          <ul className="mv-tags">
            {integrations.map(i => <li key={i}>{i}</li>)}
          </ul>
        </section>

        <section className="rs-commit band" aria-labelledby="mv-commit">
          <div className="rs-head">
            <p className="rs-eyebrow">What we stand behind</p>
            <h2 id="mv-commit">We take on your build as if it were ours.</h2>
          </div>
          <div className="rs-points">
            <div><h3>Reviewed before accepted</h3><p>Any custom feature goes through our analysis first. We accept what we can deliver well, and we tell you plainly about what we cannot.</p></div>
            <div><h3>Web technology, done properly</h3><p>Interfaces, integrations, servers and data. We reserve the right to decline anything outside web technology, so the promise on the rest stays firm.</p></div>
            <div><h3>Support that has a clock</h3><p>Six months to add what you want, twelve months to fix any bug. Both are written into our agreement, with dates.</p></div>
          </div>
        </section>

        <section className="band" id="tiers" aria-labelledby="mv-tiers">
          <div className="rs-head">
            <p className="rs-eyebrow">Private Builds</p>
            <h2 id="mv-tiers">Choose how much we take on.</h2>
            <p>We start a limited number of builds at a time. Each one is agreed in writing before work begins.</p>
          </div>
          <div className="mv-tiers">
            {tiers.map(t => (
              <article key={t.name} className={t.featured ? 'mv-tier featured' : 'mv-tier'}>
                <h3>{t.name}</h3>
                <p className="mv-price">{t.price}</p>
                <p className="mv-price-note">{t.note}</p>
                <p className="mv-tier-text">{t.text}</p>
                <ul className="rs-checks">{t.items.map(i => <li key={i}>{i}</li>)}</ul>
                <a className={t.featured ? 'sx-btn blue' : 'sx-btn'} href={mail(t.name)}>{t.cta}</a>
              </article>
            ))}
          </div>
          <p className="rs-note mv-fine">Hosting, domains and third-party usage fees are paid by you directly to each provider.</p>
        </section>

        <section className="rs-outcomes band" id="faq" aria-labelledby="mv-faq">
          <div className="rs-head">
            <p className="rs-eyebrow">Questions</p>
            <h2 id="mv-faq">Before you write to us.</h2>
          </div>
          <div className="rs-faq">
            {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="rs-cta band" id="begin" aria-labelledby="mv-cta">
          <h2 id="mv-cta">Tell us what you want to build.</h2>
          <p>Send a few lines about your product. You will hear back from the engineer who would build it, directly, with an honest answer on scope and a start date.</p>
          <div className="rs-ctas">
            <a className="sx-btn mv-white" href={mail('Private Build')}>Request a Private Build</a>
            <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer className="rs-footer">
        <a href="/" className="sx-mark"><span>&lt;/&gt;</span> Asas Virtuais</a>
        <nav aria-label="Footer">
          <a href="/rescue">Technological rescue</a>
          <a href="/never-broke-architecture">Case study</a>
          <a href="/framework">Framework</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
        <p>© {new Date().getFullYear()} Asas Virtuais</p>
      </footer>
    </div>
  )
}
