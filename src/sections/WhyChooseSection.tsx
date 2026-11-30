import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { whyChoose } from '../data/content';
import { useLanguage } from '../hooks/useLanguage';

export function WhyChooseSection({ title }: { title?: string }) {
  const { t, l } = useLanguage();
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeader id="why-title" eyebrow={t.home.whyEyebrow} title={title ?? t.home.whyTitle} text={t.home.whyText} />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title.en} delay={(i % 3) * 80} className="bg-white p-7 transition hover:bg-slate-50">
              <item.icon className="h-7 w-7 text-brand-blue" aria-hidden />
              <h3 className="mt-4 text-lg">{l(item.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{l(item.text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
