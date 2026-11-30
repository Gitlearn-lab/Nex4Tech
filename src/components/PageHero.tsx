import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface Crumb { label: string; to?: string }

/** Banner at the top of inner pages, with breadcrumb. */
export function PageHero({ title, subtitle, crumbs, children }: { title: string; subtitle?: string; crumbs: Crumb[]; children?: ReactNode }) {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-blue/25 blur-3xl" aria-hidden />
      <div className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-brand-cyan/10 blur-3xl" aria-hidden />
      <div className="container relative py-16 md:py-24">
        <nav aria-label={t.a11y.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1 text-sm text-brand-silver">
            <li>
              <Link to="/" className="hover:text-brand-cyan">{t.nav.home}</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                {c.to ? (
                  <Link to={c.to} className="hover:text-brand-cyan">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl animate-fade-up">
            <h1 className="text-4xl text-white md:text-5xl">{title}</h1>
            {subtitle && <p className="mt-5 text-lg text-brand-silver md:text-xl">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent" aria-hidden />
    </section>
  );
}
