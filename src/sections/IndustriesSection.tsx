import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { industries } from '../data/industries';
import { useLanguage } from '../hooks/useLanguage';

export function IndustriesSection() {
  const { t, l } = useLanguage();
  return (
    <section className="section bg-slate-50" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeader id="industries-title" eyebrow={t.home.industriesEyebrow} title={t.home.industriesTitle} text={t.home.industriesText} />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.id} delay={(i % 5) * 60}>
              <Link
                to={`/industries#${ind.id}`}
                className="card card-hover flex h-full flex-col items-start gap-4 p-5"
              >
                <ind.icon className="h-7 w-7 text-brand-blue" aria-hidden />
                <span className="text-sm font-semibold leading-snug text-navy">{l(ind.name)}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link to="/industries" className="btn-outline">
            {t.home.industriesLink}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
