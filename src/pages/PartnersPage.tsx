import { AlertCircle } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../sections/CtaSection';
import { ecosystems } from '../data/partners';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

export default function PartnersPage() {
  const { t, l } = useLanguage();
  useSeo('/partners');
  return (
    <>
      <PageHero title={t.partnersPage.title} subtitle={t.partnersPage.subtitle} crumbs={[{ label: t.nav.partners }]} />
      <section className="section">
        <div className="container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl">{t.partnersPage.introTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{t.partnersPage.introText}</p>
          </Reveal>

          <div className="mt-14 space-y-6">
            {ecosystems.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 60}>
                <article aria-labelledby={`${cat.id}-title`} className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-card md:grid-cols-[1fr_2fr] md:items-center">
                  <div className="flex gap-4">
                    <span className="icon-badge"><cat.icon className="h-6 w-6" aria-hidden /></span>
                    <div>
                      <h3 id={`${cat.id}-title`} className="text-lg">{l(cat.name)}</h3>
                      <p className="mt-1.5 text-sm text-slate-600">{l(cat.description)}</p>
                    </div>
                  </div>
                  <div>
                    <p className="sr-only">{t.partnersPage.vendorsLabel}</p>
                    <ul className="flex flex-wrap gap-2.5">
                      {cat.vendors.map((v) => (
                        <li key={v} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700">
                          {v}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <aside className="mt-10 flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" aria-labelledby="disclaimer-title">
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
              <div>
                <h2 id="disclaimer-title" className="text-sm font-semibold text-amber-900">{t.partnersPage.disclaimerTitle}</h2>
                <p className="mt-1 leading-relaxed">{t.partnersPage.disclaimer}</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
