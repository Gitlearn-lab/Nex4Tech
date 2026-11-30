import { useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Building2, Briefcase, MapPin, Mail, Globe, Phone, Clock, CheckCircle2, AlertTriangle, Info, Send, Loader2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { company, contactForm } from '../data/company';
import { services } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { useSeo } from '../hooks/useSeo';

type FieldName = 'fullName' | 'company' | 'email' | 'phone' | 'service' | 'subject' | 'message';
type Values = Record<FieldName, string>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto';

const REQUIRED: FieldName[] = ['fullName', 'email', 'subject', 'message'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-().]{6,20}$/;
const empty: Values = { fullName: '', company: '', email: '', phone: '', service: '', subject: '', message: '' };

export default function ContactPage() {
  const { t, l } = useLanguage();
  useSeo('/contact');
  const [params] = useSearchParams();
  const preselected = services.some((s) => s.slug === params.get('service')) ? params.get('service')! : '';

  const [values, setValues] = useState<Values>({ ...empty, service: preselected });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [honeypot, setHoneypot] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);
  const useEndpoint = Boolean(contactForm.endpoint);
  const c = t.contactPage;

  const serviceLabel = (slug: string) => {
    const s = services.find((x) => x.slug === slug);
    return s ? s.title.en : slug === 'other' ? 'Other / Not sure yet' : '';
  };

  const validate = (v: Values) => {
    const e: Partial<Record<FieldName, string>> = {};
    for (const f of REQUIRED) if (!v[f].trim()) e[f] = c.errors.required;
    if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = c.errors.email;
    if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = c.errors.phone;
    if (v.message.trim() && v.message.trim().length < 10) e.message = c.errors.tooShort;
    return e;
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as FieldName]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const focusStatus = () => requestAnimationFrame(() => statusRef.current?.focus());

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(`f-${firstInvalid}`)?.focus();
      return;
    }
    if (honeypot) return; // bot

    const payload = {
      name: values.fullName.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      service: serviceLabel(values.service),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (useEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(contactForm.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...payload, _subject: `[Website] ${payload.subject}`, _replyto: payload.email }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus('success');
        setValues({ ...empty });
      } catch {
        setStatus('error');
      }
      focusStatus();
      return;
    }

    // Email fallback: open the visitor's email app with a pre-filled message.
    const headerLines = [
      `Name: ${payload.name}`,
      payload.company && `Company: ${payload.company}`,
      `Email: ${payload.email}`,
      payload.phone && `Phone: ${payload.phone}`,
      payload.service && `Service: ${payload.service}`,
    ].filter(Boolean);
    const body = `${headerLines.join('\n')}\n\n${payload.message}`;
    const href = `mailto:${company.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('mailto');
    focusStatus();
  };

  const info = useMemo(
    () =>
      [
        { icon: Building2, label: c.company, value: company.name },
        { icon: Briefcase, label: c.business, value: l(company.descriptor) },
        { icon: MapPin, label: c.location, value: company.address || l(company.location) },
        { icon: Mail, label: c.email, value: company.email, href: `mailto:${company.email}` },
        { icon: Globe, label: c.website, value: company.website },
        company.phone && { icon: Phone, label: c.phone, value: company.phone, href: `tel:${company.phone.replace(/\s+/g, '')}` },
        l(company.hours) && { icon: Clock, label: c.hours, value: l(company.hours) },
      ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[],
    [c, l],
  );

  const field = (name: FieldName, opts: { type?: string; autoComplete?: string; textarea?: boolean } = {}) => {
    const required = REQUIRED.includes(name);
    const err = errors[name];
    const common = {
      id: `f-${name}`,
      name,
      value: values[name],
      onChange,
      required,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `f-${name}-err` : undefined,
      placeholder: (c.placeholders as Record<string, string>)[name],
      className: 'field-input',
      autoComplete: opts.autoComplete,
    } as const;
    return (
      <div className={opts.textarea ? 'sm:col-span-2' : ''}>
        <label htmlFor={`f-${name}`} className="text-sm font-medium text-navy">
          {c.fields[name]} {required && <span className="text-red-600" aria-hidden>*</span>}
        </label>
        {opts.textarea ? <textarea {...common} rows={6} maxLength={5000} /> : <input {...common} type={opts.type ?? 'text'} maxLength={200} />}
        {err && (
          <p id={`f-${name}-err`} className="mt-1.5 text-xs font-medium text-red-600">
            {err}
          </p>
        )}
      </div>
    );
  };

  const done = status === 'success' || status === 'mailto';

  return (
    <>
      <PageHero title={c.title} subtitle={c.subtitle} crumbs={[{ label: t.nav.contact }]} />
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          {/* Contact information */}
          <aside>
            <h2 className="text-2xl">{c.infoTitle}</h2>
            <p className="mt-3 text-slate-600">{c.infoText}</p>
            <dl className="mt-8 space-y-5">
              {info.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-brand-cyan">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{item.label}</dt>
                    <dd className="mt-0.5 font-semibold text-navy">
                      {item.href ? <a href={item.href} className="hover:text-brand-blue">{item.value}</a> : item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            {company.address && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  title={c.mapTitle}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </aside>

          {/* Form */}
          <div className="card p-6 md:p-10">
            <h2 className="text-2xl">{c.formTitle}</h2>

            {!useEndpoint && (
              <div className="mt-4 flex gap-3 rounded-xl border border-brand-blue/20 bg-brand-blue/5 p-4 text-sm text-slate-700">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" aria-hidden />
                <p>
                  <strong className="text-navy">{c.mailtoNoteTitle}: </strong>
                  {c.mailtoNote}
                </p>
              </div>
            )}

            <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
              {status === 'success' && (
                <StatusBox tone="success" title={c.successTitle} text={c.successText} />
              )}
              {status === 'mailto' && (
                <StatusBox tone="info" title={c.mailtoOpened}>
                  {c.mailtoOpenedText} <a className="font-semibold underline" href={`mailto:${company.email}`}>{company.email}</a>.
                </StatusBox>
              )}
              {status === 'error' && (
                <StatusBox tone="error" title={c.errorTitle}>
                  {c.errorText} <a className="font-semibold underline" href={`mailto:${company.email}`}>{company.email}</a>.
                </StatusBox>
              )}
            </div>

            {done ? (
              <button type="button" className="btn-outline mt-6" onClick={() => setStatus('idle')}>
                {c.sendAnother}
              </button>
            ) : (
              <form noValidate onSubmit={onSubmit} className="relative mt-6">
                <p className="mb-5 text-xs text-slate-500">{c.formIntro}</p>
                {Object.values(errors).some(Boolean) && (
                  <p role="alert" className="mb-5 text-sm font-medium text-red-600">{c.errors.fix}</p>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  {field('fullName', { autoComplete: 'name' })}
                  {field('company', { autoComplete: 'organization' })}
                  {field('email', { type: 'email', autoComplete: 'email' })}
                  {field('phone', { type: 'tel', autoComplete: 'tel' })}
                  <div>
                    <label htmlFor="f-service" className="text-sm font-medium text-navy">{c.fields.service}</label>
                    <select id="f-service" name="service" value={values.service} onChange={onChange} className="field-input">
                      <option value="">{c.selectService}</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>{l(s.title)}</option>
                      ))}
                      <option value="other">{c.otherService}</option>
                    </select>
                  </div>
                  {field('subject')}
                  {field('message', { textarea: true })}
                </div>
                {/* Honeypot field for spam bots — hidden from people and assistive tech */}
                <div className="absolute -left-[9999px]" aria-hidden>
                  <label>
                    Leave this field empty
                    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>
                <p className="mt-5 text-xs text-slate-500">{c.consent}</p>
                <button type="submit" className="btn-primary mt-6 w-full px-8 py-3.5 sm:w-auto" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {c.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden /> {useEndpoint ? c.submit : c.submitEmail}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function StatusBox({ tone, title, text, children }: { tone: 'success' | 'error' | 'info'; title: string; text?: string; children?: ReactNode }) {
  const styles = {
    success: { box: 'border-emerald-200 bg-emerald-50 text-emerald-900', Icon: CheckCircle2, icon: 'text-emerald-600' },
    error: { box: 'border-red-200 bg-red-50 text-red-900', Icon: AlertTriangle, icon: 'text-red-600' },
    info: { box: 'border-brand-blue/25 bg-brand-blue/5 text-navy', Icon: Mail, icon: 'text-brand-blue' },
  }[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`mt-6 flex gap-3 rounded-xl border p-5 ${styles.box}`}>
      <styles.Icon className={`mt-0.5 h-5 w-5 shrink-0 ${styles.icon}`} aria-hidden />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm">{text}{children}</p>
      </div>
    </div>
  );
}
