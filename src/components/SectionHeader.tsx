import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  id?: string;
}

export function SectionHeader({ eyebrow, title, text, align = 'center', dark = false, id }: Props) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-brand-cyan' : ''}`}>{eyebrow}</p>}
      <h2 id={id} className={`mt-3 text-3xl md:text-4xl ${dark ? 'text-white' : ''}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg ${dark ? 'text-brand-silver' : 'text-slate-600'}`}>{text}</p>}
    </Reveal>
  );
}
