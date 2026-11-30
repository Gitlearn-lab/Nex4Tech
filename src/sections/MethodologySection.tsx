import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { methodology } from '../data/content';
import { useLanguage } from '../hooks/useLanguage';

export function MethodologySection() {
  const { t, l } = useLanguage();
  return (
    <section className="section relative overflow-hidden bg-navy-900" aria-labelledby="method-title">
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
      <div className="container relative">
        <SectionHeader dark id="method-title" eyebrow={t.home.methodEyebrow} title={t.home.methodTitle} text={t.home.methodText} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {methodology.map((step, i) => (
            <Reveal as="li" key={step.title.en} delay={i * 70} className="relative">
              {i < methodology.length - 1 && (
                <span className="absolute left-[calc(50%+2rem)] top-7 hidden h-px w-[calc(100%-4rem+1rem)] bg-gradient-to-r from-brand-cyan/70 to-brand-blue/30 lg:block" aria-hidden />
              )}
              <div className="flex h-full flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center lg:border-0 lg:bg-transparent lg:p-0">
                <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-cyan/40 bg-navy text-brand-cyan">
                  <step.icon className="h-6 w-6" aria-hidden />
                  <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue font-['Inter'] text-[0.7rem] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-4 text-base text-white">{l(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-silver">{l(step.text)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
