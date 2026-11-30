import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, ShieldCheck, Server } from 'lucide-react';
import { HeroVisual } from '../components/HeroVisual';
import { useLanguage } from '../hooks/useLanguage';

export function HeroSection() {
  const { t } = useLanguage();
  const pillarIcons = [BrainCircuit, ShieldCheck, Server];
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white" aria-labelledby="hero-title">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -left-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-blue/20 blur-3xl" aria-hidden />
      <div className="absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-brand-cyan/15 blur-3xl" aria-hidden />
      <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse-soft" aria-hidden />
            {t.home.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl xl:text-6xl">
            {t.home.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-brand-silver md:text-xl">{t.home.heroText}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/services" className="btn-primary px-6 py-3.5">
              {t.home.ctaServices}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to="/contact" className="btn-outline-light px-6 py-3.5">
              {t.home.ctaContact}
            </Link>
          </div>
          <ul className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-6">
            {t.home.pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <li key={p} className="flex flex-col gap-2 text-sm font-medium text-white/90 sm:flex-row sm:items-center">
                  <Icon className="h-5 w-5 shrink-0 text-brand-cyan" aria-hidden />
                  {p}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
