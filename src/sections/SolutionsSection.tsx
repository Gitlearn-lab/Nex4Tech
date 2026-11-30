import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { solutions } from '../data/solutions';
import { useLanguage } from '../hooks/useLanguage';

export function SolutionsSection() {
  const { t, l } = useLanguage();
  return (
    <section className="section" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeader id="tech-title" eyebrow={t.home.techEyebrow} title={t.home.techTitle} text={t.home.techText} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 80}>
              <Link to={`/solutions#${s.id}`} className="card card-hover group flex h-full gap-4">
                <span className="icon-badge h-11 w-11">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-navy group-hover:text-brand-blue">{l(s.title)}</span>
                  <span className="mt-1.5 line-clamp-2 block text-sm text-slate-600">{l(s.description)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/solutions" className="btn-outline">
            {t.home.techLink}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
