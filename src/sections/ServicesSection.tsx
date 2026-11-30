import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ServiceCard } from '../components/ServiceCard';
import { Reveal } from '../components/Reveal';
import { services } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';

export function ServicesSection() {
  const { t } = useLanguage();
  return (
    <section className="section bg-slate-50" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader id="services-title" eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle} text={t.home.servicesText} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 80}>
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
          <Reveal delay={240}>
            <Link
              to="/services"
              className="group flex h-full min-h-[14rem] flex-col justify-between rounded-2xl bg-navy-900 p-6 text-white transition hover:bg-navy"
            >
              <span className="text-lg font-semibold">{t.common.viewAllServices}</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue transition group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
