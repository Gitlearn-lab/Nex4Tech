import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const { t, l } = useLanguage();
  const Icon = service.icon;
  return (
    <Link
      to={`/services/${service.slug}`}
      className="card card-hover group relative flex h-full flex-col overflow-hidden"
    >
      <span className="absolute right-5 top-5 font-['Inter'] text-xs font-semibold text-slate-300" aria-hidden>
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="icon-badge transition group-hover:from-brand-blue group-hover:to-brand-cyan group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg leading-snug">{l(service.title)}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{l(service.short)}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
        {t.common.learnMore}
        <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
      <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-cyan transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
    </Link>
  );
}
