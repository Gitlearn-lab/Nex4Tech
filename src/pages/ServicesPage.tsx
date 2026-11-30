import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../sections/CtaSection';
import { services } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

export default function ServicesPage() {
  const { t, l } = useLanguage();
  useSeo('/services');
  return (
    <>
      <PageHero title={t.servicesPage.title} subtitle={t.servicesPage.subtitle} crumbs={[{ label: t.nav.services }]} />

      {/* Quick index */}
      <nav aria-label={t.a11y.servicesMenu} className="border-b border-slate-200 bg-white">
        <ul className="container flex gap-2 overflow-x-auto py-4 [scrollbar-width:thin]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-navy hover:border-brand-blue hover:text-brand-blue">
                <s.icon className="h-4 w-4 text-brand-blue" aria-hidden />
                {l(s.title)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="section space-y-8">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="container">
            <Reveal>
              <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card lg:grid-cols-[1fr_1.1fr]">
                <div className="relative bg-navy-900 p-8 text-white md:p-10">
                  <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
                  <div className="relative">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white">
                        <s.icon className="h-7 w-7" aria-hidden />
                      </span>
                      <span className="font-['Inter'] text-sm font-semibold text-brand-cyan">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
                    </div>
                    <h2 id={`${s.slug}-title`} className="mt-6 text-2xl text-white md:text-3xl">{l(s.title)}</h2>
                    <p className="mt-4 text-brand-silver">{l(s.short)}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link to={`/services/${s.slug}`} className="btn-primary">
                        {t.common.learnMore}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <Link to={`/contact?service=${s.slug}`} className="btn-outline-light">
                        {t.common.contactUs}
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="p-8 md:p-10">
                  <p className="leading-relaxed text-slate-600">{l(s.description)}</p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider">{t.common.whatWeDeliver}</h3>
                      <ul className="mt-4 space-y-2.5">
                        {l(s.items).map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm text-slate-700">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider">{t.common.businessBenefits}</h3>
                      <ul className="mt-4 space-y-2.5">
                        {l(s.benefits).map((b) => (
                          <li key={b} className="flex gap-2.5 text-sm text-slate-700">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" aria-hidden />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </section>
        ))}
      </div>
      <CtaSection />
    </>
  );
}
