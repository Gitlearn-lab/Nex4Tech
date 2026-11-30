import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, TrendingUp } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { getService, services } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundPage />;
  return <ServiceDetail slug={service.slug} />;
}

function ServiceDetail({ slug }: { slug: string }) {
  const { t, l } = useLanguage();
  useSeo(`/services/${slug}`);
  const service = getService(slug)!;
  const others = services.filter((s) => s.slug !== slug).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <PageHero
        title={l(service.title)}
        subtitle={l(service.short)}
        crumbs={[{ label: t.nav.services, to: '/services' }, { label: l(service.title) }]}
      >
        <span className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-blue to-brand-cyan text-white shadow-[0_20px_50px_-15px_rgba(0,198,240,0.6)] md:inline-flex">
          <Icon className="h-11 w-11" aria-hidden />
        </span>
      </PageHero>

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Reveal>
              <h2 className="text-2xl md:text-3xl">{t.common.howWeHelp}</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{l(service.description)}</p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-12 text-2xl">{t.common.whatWeDeliver}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {l(service.items).map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-navy shadow-card">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                      <Check className="h-4 w-4" aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <h2 className="mt-12 text-2xl">{t.common.businessBenefits}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {l(service.benefits).map((b) => (
                  <li key={b} className="flex gap-3 rounded-xl bg-slate-50 p-5">
                    <TrendingUp className="h-5 w-5 shrink-0 text-brand-cyan" aria-hidden />
                    <span className="text-sm font-medium text-slate-700">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-8 text-white">
              <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
              <div className="relative">
                <h2 className="text-xl text-white">{t.servicesPage.detailCta}</h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-silver">{t.servicesPage.detailCtaText}</p>
                <Link to={`/contact?service=${service.slug}`} className="btn-primary mt-6 w-full">
                  {t.common.contactUs}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
            <nav aria-label={t.footer.services} className="mt-6 rounded-2xl border border-slate-200 p-4">
              <ul className="space-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      aria-current={s.slug === slug ? 'page' : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                        s.slug === slug ? 'bg-navy text-white' : 'text-slate-700 hover:bg-slate-50 hover:text-brand-blue'
                      }`}
                    >
                      <s.icon className={`h-4 w-4 shrink-0 ${s.slug === slug ? 'text-brand-cyan' : 'text-brand-blue'}`} aria-hidden />
                      {l(s.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <section className="section bg-slate-50 pt-16 md:pt-20" aria-labelledby="other-title">
        <div className="container">
          <h2 id="other-title" className="mb-8 text-2xl">{t.common.otherServices}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
