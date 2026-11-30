import { Reveal } from '../components/Reveal';
import { useLanguage } from '../hooks/useLanguage';

export function IntroSection() {
  const { t } = useLanguage();
  return (
    <section className="section" aria-labelledby="intro-title">
      <div className="container grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">{t.home.introEyebrow}</p>
          <h2 id="intro-title" className="mt-3 text-3xl md:text-4xl">{t.home.introTitle}</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">{t.home.introText1}</p>
          <p className="mt-4 leading-relaxed text-slate-600">{t.home.introText2}</p>
        </Reveal>
        <Reveal delay={120} className="self-center">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-card md:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-navy">{t.home.lifecycleLabel}</p>
            <ol className="relative mt-6 space-y-3">
              <span className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-brand-cyan to-brand-blue" aria-hidden />
              {t.home.lifecycle.map((step, i) => (
                <li key={step} className="relative flex items-center gap-4">
                  <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy font-['Inter'] text-xs font-bold text-brand-cyan ring-4 ring-white">
                    {i + 1}
                  </span>
                  <span className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
