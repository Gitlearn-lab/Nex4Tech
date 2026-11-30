import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { LogoMark } from '../components/Logo';
import { company } from '../data/company';
import { useLanguage } from '../hooks/useLanguage';

export function CtaSection() {
  const { t } = useLanguage();
  return (
    <section className="section pt-0 md:pt-0" aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#0d3670] to-navy-900 px-6 py-14 text-white md:px-14 md:py-16">
            <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
            <LogoMark variant="white" className="absolute -right-10 -top-10 h-64 w-64 opacity-[0.07]" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <h2 id="cta-title" className="text-3xl text-white md:text-4xl">{t.cta.title}</h2>
                <p className="mt-4 max-w-2xl text-lg text-brand-silver">{t.cta.text}</p>
                <a href={`mailto:${company.email}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-cyan hover:underline">
                  <Mail className="h-4 w-4" aria-hidden />
                  {company.email}
                </a>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                <Link to="/contact" className="btn-primary px-7 py-3.5">
                  {t.cta.primary}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link to="/services" className="btn-outline-light px-7 py-3.5">
                  {t.cta.secondary}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
