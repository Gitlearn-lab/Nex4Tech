import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { mainNav } from '../data/navigation';
import { services } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';

const linkBase = 'relative rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors';

export function Header() {
  const { t, l } = useLanguage();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open; close with Escape
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      setDropdownOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow supports-[backdrop-filter]:bg-white/80 ${
        scrolled ? 'border-slate-200 shadow-[0_6px_24px_-12px_rgba(7,24,46,0.25)]' : 'border-transparent'
      }`}
    >
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="shrink-0 rounded-md" aria-label="Nex4Tech Solution — Home">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t.a11y.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.hasDropdown ? (
                <li key={item.path}>
                  <div
                    ref={dropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    onBlur={(e) => {
                      if (!dropdownRef.current?.contains(e.relatedTarget as Node)) setDropdownOpen(false);
                    }}
                  >
                    <NavLink
                      to={item.path}
                      className={({ isActive }) => `${linkBase} pr-1 ${isActive ? 'text-brand-blue' : 'text-slate-700 hover:text-brand-blue'}`}
                    >
                      {t.nav[item.label]}
                    </NavLink>
                    <button
                      type="button"
                      className="rounded-md p-1 text-slate-500 hover:text-brand-blue"
                      aria-expanded={dropdownOpen}
                      aria-controls="services-dropdown"
                      aria-label={t.a11y.servicesMenu}
                      // Mouse users already opened it by hovering; keyboard users toggle it
                      onClick={(e) => setDropdownOpen((o) => (e.detail > 0 ? true : !o))}
                    >
                      <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                    <div
                      id="services-dropdown"
                      className={`absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-3 transition duration-200 ${
                        dropdownOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-card-hover">
                        <ul className="grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/services/${s.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                              >
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-brand-blue group-hover:bg-navy group-hover:text-brand-cyan">
                                  <s.icon className="h-[18px] w-[18px]" aria-hidden />
                                </span>
                                <span className="text-sm font-semibold leading-snug text-navy">{l(s.title)}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to="/services"
                          className="mt-2 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy"
                        >
                          {t.nav.allServices}
                          <ArrowRight className="h-4 w-4 text-brand-cyan" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              ) : item.path === '/contact' ? null : (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => `${linkBase} ${isActive ? 'text-brand-blue' : 'text-slate-700 hover:text-brand-blue'}`}
                  >
                    {t.nav[item.label]}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <Link to="/contact" className="btn-primary py-2.5">
            {t.nav.contact}
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <span className="hidden sm:block">
            <LanguageSwitcher />
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-navy"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

    </header>
      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-slate-200 bg-white xl:hidden"
      >
        <nav aria-label={t.a11y.mainNav} className="container py-6">
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.path} className="border-b border-slate-100">
                {item.hasDropdown ? (
                  <>
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.path}
                        end
                        className={({ isActive }) => `block flex-1 py-4 text-base font-semibold ${isActive ? 'text-brand-blue' : 'text-navy'}`}
                      >
                        {t.nav[item.label]}
                      </NavLink>
                      <button
                        type="button"
                        className="rounded-md p-3 text-slate-500"
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services"
                        aria-label={t.a11y.servicesMenu}
                        onClick={() => setMobileServicesOpen((o) => !o)}
                      >
                        <ChevronDown className={`h-5 w-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                    </div>
                    <ul id="mobile-services" hidden={!mobileServicesOpen} className="mb-3 space-y-1 border-l-2 border-brand-cyan/40 pl-4">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <NavLink
                            to={`/services/${s.slug}`}
                            className={({ isActive }) => `flex items-center gap-2 py-2 text-sm ${isActive ? 'text-brand-blue' : 'text-slate-600'}`}
                          >
                            <s.icon className="h-4 w-4 text-brand-blue" aria-hidden />
                            {l(s.title)}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) => `block py-4 text-base font-semibold ${isActive ? 'text-brand-blue' : 'text-navy'}`}
                  >
                    {t.nav[item.label]}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col items-start gap-4">
            <LanguageSwitcher />
            <Link to="/contact" className="btn-primary w-full">
              {t.nav.contact}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
