import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaSection } from '../sections/CtaSection';
import { solutions } from '../data/solutions';
import { getService } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

export default function SolutionsPage() {
  const { t, l } = useLanguage();
  useSeo('/solutions');
  return (
    <>
      <PageHero title={t.solutionsPage.title} subtitle={t.solutionsPage.subtitle} crumbs={[{ label: t.nav.solutions }]} />
      <section className="section">
        <div className="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => {
            const related = getService(s.service);
            return (
              <Reveal key={s.id} delay={(i % 3) * 80}>
                <article id={s.id} aria-labelledby={`${s.id}-title`} className="card card-hover flex h-full flex-col p-7">
                  <span className="icon-badge"><s.icon className="h-6 w-6" aria-hidden /></span>
                  <h2 id={`${s.id}-title`} className="mt-5 text-xl">{l(s.title)}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{l(s.description)}</p>
                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">{t.common.keyCapabilities}</h3>
                  <ul className="mt-3 flex-1 space-y-2">
                    {l(s.capabilities).map((c) => (
                      <li key={c} className="flex gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                        {c}
                      </li>
                    ))}
                  </ul>
                  {related && (
                    <Link to={`/services/${related.slug}`} className="mt-6 inline-flex items-center gap-1.5 border-t border-slate-100 pt-5 text-sm font-semibold text-brand-blue hover:gap-2.5">
                      {t.common.relatedService}: {l(related.title)}
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaSection />
    </>
  );
}
