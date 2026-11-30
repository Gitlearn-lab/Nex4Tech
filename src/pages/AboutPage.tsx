import { Eye, Target, MapPin, Globe2, Cpu, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { LogoMark } from '../components/Logo';
import { MethodologySection } from '../sections/MethodologySection';
import { WhyChooseSection } from '../sections/WhyChooseSection';
import { CtaSection } from '../sections/CtaSection';
import { coreValues } from '../data/content';
import { company } from '../data/company';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

export default function AboutPage() {
  const { t, l } = useLanguage();
  useSeo('/about');
  const facts = [
    { icon: MapPin, label: t.about.hqLabel, value: l(company.location) },
    { icon: Globe2, label: t.about.marketsLabel, value: company.markets.map((m) => l(m)).join(' · ') },
    { icon: Cpu, label: t.about.focusLabel, value: t.about.focusValue },
  ];

  return (
    <>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} crumbs={[{ label: t.nav.about }]} />

      {/* Overview */}
      <section className="section" aria-labelledby="overview-title">
        <div className="container grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">{t.about.overviewEyebrow}</p>
            <h2 id="overview-title" className="mt-3 text-3xl md:text-4xl">{t.about.overviewTitle}</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{t.about.overview1}</p>
            <p className="mt-4 leading-relaxed text-slate-600">{t.about.overview2}</p>
          </Reveal>
          <Reveal delay={120}>
            <dl className="card space-y-6 p-8">
              <LogoMark className="h-14 w-14" />
              {facts.map((f) => (
                <div key={f.label} className="flex gap-4 border-t border-slate-100 pt-5">
                  <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{f.label}</dt>
                    <dd className="mt-1 font-semibold text-navy">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="pb-20 md:pb-28" aria-label={`${t.about.visionTitle} / ${t.about.missionTitle}`}>
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, title: t.about.visionTitle, text: t.about.vision },
            { icon: Target, title: t.about.missionTitle, text: t.about.mission },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 100}>
              <article className="relative h-full overflow-hidden rounded-2xl bg-navy-900 p-8 text-white md:p-10">
                <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/20 text-brand-cyan">
                    <b.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 text-2xl text-white">{b.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-brand-silver">“{b.text}”</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="section bg-slate-50" aria-labelledby="values-title">
        <div className="container">
          <SectionHeader id="values-title" eyebrow={t.about.valuesEyebrow} title={t.about.valuesTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal key={v.title.en} delay={(i % 3) * 80}>
                <article className="card card-hover h-full">
                  <span className="icon-badge"><v.icon className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-5 text-lg">{l(v.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{l(v.text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container">
          <SectionHeader id="approach-title" eyebrow={t.about.approachEyebrow} title={t.about.approachTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.about.approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className="h-full border-l-2 border-brand-cyan pl-5">
                  <CheckCircle2 className="h-6 w-6 text-brand-blue" aria-hidden />
                  <h3 className="mt-3 text-lg">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MethodologySection />
      <WhyChooseSection title={t.about.whyTitle} />
      <CtaSection />
    </>
  );
}
