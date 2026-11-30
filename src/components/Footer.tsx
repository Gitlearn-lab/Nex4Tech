import { Link } from 'react-router-dom';
import { Mail, MapPin, Globe, Phone, Linkedin, Facebook, Youtube } from 'lucide-react';
import { Logo } from './Logo';
import { company } from '../data/company';
import { services } from '../data/services';
import { mainNav } from '../data/navigation';
import { useLanguage } from '../hooks/useLanguage';

export function Footer() {
  const { t, l } = useLanguage();
  const year = new Date().getFullYear();
  const socials = [
    { href: company.social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: company.social.facebook, label: 'Facebook', Icon: Facebook },
    { href: company.social.youtube, label: 'YouTube', Icon: Youtube },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-brand-silver">
      <div className="grid-bg absolute inset-0 opacity-30" aria-hidden />
      <div className="h-px bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent" aria-hidden />
      <div className="container relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="Nex4Tech Solution — Home" className="inline-block rounded-md">
            <Logo variant="white" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{t.footer.about}</p>
          <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-brand-cyan">{company.slogan}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 hover:border-brand-cyan hover:text-brand-cyan"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label={t.footer.company} className="lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.company}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-brand-cyan">
                  {t.nav[item.label]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.services} className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.services}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-brand-cyan">
                  {l(s.title)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden />
              <span>{company.address || l(company.location)}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden />
              <a href={`mailto:${company.email}`} className="hover:text-brand-cyan">{company.email}</a>
            </li>
            {company.phone && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden />
                <a href={`tel:${company.phone.replace(/\s+/g, '')}`} className="hover:text-brand-cyan">{company.phone}</a>
              </li>
            )}
            <li className="flex gap-3">
              <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden />
              <span>{company.website}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {company.name}. {t.footer.rights}</p>
          <p>{t.footer.trademark}</p>
        </div>
      </div>
    </footer>
  );
}
