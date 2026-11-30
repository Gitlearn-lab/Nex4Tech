import {
  Layers, BrainCircuit, ShieldCheck, Hammer, LifeBuoy, Handshake,
  Lightbulb, Lock, Scale, Award, BadgeCheck, Users,
  Search, ClipboardCheck, PenTool, Rocket, Shield, Settings2, Headphones,
  type LucideIcon,
} from 'lucide-react';
import type { Localized } from './types';

interface Item { icon: LucideIcon; title: Localized; text: Localized }

/** ─── "WHY CHOOSE NEX4TECH" ─────────────────────────────────────────── */
export const whyChoose: Item[] = [
  { icon: Layers, title: { en: 'End-to-end IT solutions', km: 'ដំណោះស្រាយ IT ពេញលេញ' },
    text: { en: 'One accountable partner from consulting and design to implementation, security and ongoing support.', km: 'ដៃគូតែមួយដែលទទួលខុសត្រូវ ចាប់ពីការប្រឹក្សា និងការរចនា រហូតដល់ការអនុវត្ត សន្តិសុខ និងការគាំទ្របន្ត។' } },
  { icon: BrainCircuit, title: { en: 'AI-driven innovation', km: 'នវានុវត្តន៍ដោយ AI' },
    text: { en: 'Practical AI and automation applied where they create measurable value for your organization.', km: 'AI និងស្វ័យប្រវត្តិកម្មជាក់ស្តែង ដែលអនុវត្តនៅកន្លែងដែលបង្កើតតម្លៃអាចវាស់វែងបានសម្រាប់ស្ថាប័នរបស់អ្នក។' } },
  { icon: ShieldCheck, title: { en: 'Cybersecurity-focused approach', km: 'វិធីសាស្ត្រផ្តោតលើសន្តិសុខសាយប័រ' },
    text: { en: 'Security is designed into every project from day one — not added as an afterthought.', km: 'សន្តិសុខត្រូវបានរចនាចូលក្នុងគ្រប់គម្រោងតាំងពីថ្ងៃដំបូង មិនមែនបន្ថែមនៅពេលក្រោយនោះទេ។' } },
  { icon: Hammer, title: { en: 'Professional implementation', km: 'ការអនុវត្តប្រកបដោយវិជ្ជាជីវៈ' },
    text: { en: 'Structured project delivery with clear scope, quality checks, documentation and handover.', km: 'ការអនុវត្តគម្រោងប្រកបដោយរចនាសម្ព័ន្ធ ជាមួយវិសាលភាពច្បាស់លាស់ ការត្រួតពិនិត្យគុណភាព ឯកសារ និងការប្រគល់ការងារ។' } },
  { icon: LifeBuoy, title: { en: 'Reliable technical support', km: 'ការគាំទ្របច្ចេកទេសដែលអាចទុកចិត្តបាន' },
    text: { en: 'Responsive remote and onsite support backed by agreed service levels.', km: 'ការគាំទ្រពីចម្ងាយ និងនៅនឹងកន្លែងដែលឆ្លើយតបរហ័ស ផ្អែកលើកម្រិតសេវាកម្មដែលបានព្រមព្រៀង។' } },
  { icon: Handshake, title: { en: 'Long-term technology partnership', km: 'ភាពជាដៃគូបច្ចេកវិទ្យារយៈពេលវែង' },
    text: { en: 'We grow with you — continuously improving your environment as your business evolves.', km: 'យើងរីកចម្រើនជាមួយអ្នក — បន្តកែលម្អបរិស្ថានរបស់អ្នកស្របតាមការវិវត្តនៃអាជីវកម្ម។' } },
];

/** ─── DELIVERY METHODOLOGY ──────────────────────────────────────────── */
export const methodology: Item[] = [
  { icon: Search, title: { en: 'Discover', km: 'ស្វែងយល់' }, text: { en: 'Understand your goals, challenges and current environment.', km: 'ស្វែងយល់ពីគោលដៅ បញ្ហាប្រឈម និងបរិស្ថានបច្ចុប្បន្នរបស់អ្នក។' } },
  { icon: ClipboardCheck, title: { en: 'Assess', km: 'វាយតម្លៃ' }, text: { en: 'Evaluate infrastructure, security posture, risks and gaps.', km: 'វាយតម្លៃហេដ្ឋារចនាសម្ព័ន្ធ ស្ថានភាពសន្តិសុខ ហានិភ័យ និងចន្លោះខ្វះខាត។' } },
  { icon: PenTool, title: { en: 'Design', km: 'រចនា' }, text: { en: 'Architect a secure, scalable solution and delivery plan.', km: 'រចនាដំណោះស្រាយដែលមានសុវត្ថិភាព អាចពង្រីកបាន និងផែនការអនុវត្ត។' } },
  { icon: Rocket, title: { en: 'Implement', km: 'អនុវត្ត' }, text: { en: 'Deploy and integrate with minimal disruption to operations.', km: 'ដំឡើង និងធ្វើសមាហរណកម្ម ដោយរំខានប្រតិបត្តិការតិចបំផុត។' } },
  { icon: Shield, title: { en: 'Secure', km: 'ធានាសុវត្ថិភាព' }, text: { en: 'Harden, test and validate controls before handover.', km: 'ពង្រឹង សាកល្បង និងផ្ទៀងផ្ទាត់វិធានការ មុនពេលប្រគល់ការងារ។' } },
  { icon: Settings2, title: { en: 'Manage', km: 'គ្រប់គ្រង' }, text: { en: 'Monitor, maintain and optimize performance over time.', km: 'តាមដាន ថែទាំ និងបង្កើនប្រសិទ្ធភាពជាបន្តបន្ទាប់។' } },
  { icon: Headphones, title: { en: 'Support', km: 'គាំទ្រ' }, text: { en: 'Provide responsive support and continuous improvement.', km: 'ផ្តល់ការគាំទ្ររហ័ស និងការកែលម្អជាបន្តបន្ទាប់។' } },
];

/** ─── CORE VALUES ───────────────────────────────────────────────────── */
export const coreValues: Item[] = [
  { icon: Lightbulb, title: { en: 'Innovation', km: 'នវានុវត្តន៍' }, text: { en: 'We apply new technology thoughtfully to solve real business problems.', km: 'យើងអនុវត្តបច្ចេកវិទ្យាថ្មីដោយការពិចារណា ដើម្បីដោះស្រាយបញ្ហាអាជីវកម្មពិតប្រាកដ។' } },
  { icon: Lock, title: { en: 'Security', km: 'សន្តិសុខ' }, text: { en: 'We protect our clients’ systems and information as if they were our own.', km: 'យើងការពារប្រព័ន្ធ និងព័ត៌មានរបស់អតិថិជន ដូចជារបស់យើងផ្ទាល់។' } },
  { icon: Scale, title: { en: 'Integrity', km: 'សុចរិតភាព' }, text: { en: 'We give honest advice and recommend only what our clients need.', km: 'យើងផ្តល់ដំបូន្មានដោយស្មោះត្រង់ និងណែនាំតែអ្វីដែលអតិថិជនត្រូវការប៉ុណ្ណោះ។' } },
  { icon: Award, title: { en: 'Excellence', km: 'ឧត្តមភាព' }, text: { en: 'We hold our work to high professional and technical standards.', km: 'យើងរក្សាការងាររបស់យើងតាមស្តង់ដារវិជ្ជាជីវៈ និងបច្ចេកទេសខ្ពស់។' } },
  { icon: BadgeCheck, title: { en: 'Reliability', km: 'ភាពអាចទុកចិត្តបាន' }, text: { en: 'We do what we commit to, on time and as agreed.', km: 'យើងធ្វើតាមអ្វីដែលយើងបានសន្យា ទាន់ពេលវេលា និងតាមការព្រមព្រៀង។' } },
  { icon: Users, title: { en: 'Partnership', km: 'ភាពជាដៃគូ' }, text: { en: 'We build long-term relationships based on trust and shared success.', km: 'យើងកសាងទំនាក់ទំនងរយៈពេលវែងដោយផ្អែកលើទំនុកចិត្ត និងភាពជោគជ័យរួមគ្នា។' } },
];
