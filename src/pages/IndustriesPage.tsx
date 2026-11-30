import { Info } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../sections/CtaSection';
import { industries } from '../data/industries';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

export default function IndustriesPage() {
  const { t, l } = useLanguage();
  useSeo('/industries');
  return (
    <>
      <PageHero title={t.industriesPage.title} subtitle={t.industriesPage.subtitle} crumbs={[{ label: t.nav.industries }]} />
      <section className="section">
        <div className="container">
          <p className="mb-10 flex items-start gap-2 text-sm text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {t.industriesPage.note}
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal key={ind.id} delay={(i % 2) * 80}>
                <article id={ind.id} aria-labelledby={`${ind.id}-title`} className="card card-hover flex h-full flex-col gap-5 p-7 sm:flex-row">
                  <span className="icon-badge h-14 w-14"><ind.icon className="h-7 w-7" aria-hidden /></span>
                  <div>
                    <h2 id={`${ind.id}-title`} className="text-xl">{l(ind.name)}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{l(ind.description)}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {l(ind.focus).map((f) => (
                        <li key={f} className="rounded-full bg-brand-blue/[0.07] px-3 py-1 text-xs font-medium text-navy">{f}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
