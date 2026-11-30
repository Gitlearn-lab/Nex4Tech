import { Link } from 'react-router-dom';
import { LogoMark } from '../components/Logo';
import { useLanguage } from '../hooks/useLanguage';
import { useEffect } from 'react';

export default function NotFoundPage() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = `${t.notFound.title} | Nex4Tech Solution`;
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex';
    return () => robots?.remove();
  }, [t]);
  return (
    <section className="section">
      <div className="container flex flex-col items-center text-center">
        <LogoMark className="h-20 w-20" />
        <p className="mt-6 font-['Inter'] text-6xl font-extrabold text-navy">404</p>
        <h1 className="mt-4 text-2xl">{t.notFound.title}</h1>
        <p className="mt-3 text-slate-600">{t.notFound.text}</p>
        <Link to="/" className="btn-primary mt-8">{t.notFound.back}</Link>
      </div>
    </section>
  );
}
