import { Landmark, Building2, RadioTower, HeartPulse, GraduationCap, Factory, ShoppingBag, Truck, Briefcase, Store, type LucideIcon } from 'lucide-react';
import type { Localized, LocalizedList } from './types';

export interface Industry {
  id: string;
  icon: LucideIcon;
  name: Localized;
  description: Localized;
  focus: LocalizedList;
}

/**
 * ─── INDUSTRIES ─────────────────────────────────────────────────────────
 * Describes how Nex4Tech can support each sector. These are capabilities,
 * not customer references — do not list client names unless you have
 * written permission to do so.
 */
export const industries: Industry[] = [
  {
    id: 'banking',
    icon: Landmark,
    name: { en: 'Banking & Financial Services', km: 'ធនាគារ និងសេវាហិរញ្ញវត្ថុ' },
    description: {
      en: 'Financial institutions need always-on systems, strong security and evidence for regulators. We help strengthen security operations, protect customer data and modernize infrastructure for digital banking services.',
      km: 'ស្ថាប័នហិរញ្ញវត្ថុត្រូវការប្រព័ន្ធដែលដំណើរការជានិច្ច សន្តិសុខរឹងមាំ និងភស្តុតាងសម្រាប់និយ័តករ។ យើងជួយពង្រឹងប្រតិបត្តិការសន្តិសុខ ការពារទិន្នន័យអតិថិជន និងធ្វើទំនើបកម្មហេដ្ឋារចនាសម្ព័ន្ធសម្រាប់សេវាធនាគារឌីជីថល។',
    },
    focus: {
      en: ['SOC & SIEM monitoring', 'Data protection & resilience', 'Secure digital channels'],
      km: ['ការតាមដាន SOC និង SIEM', 'ការការពារ និងភាពធន់នៃទិន្នន័យ', 'បណ្តាញឌីជីថលដែលមានសុវត្ថិភាព'],
    },
  },
  {
    id: 'government',
    icon: Building2,
    name: { en: 'Government & Public Sector', km: 'រដ្ឋាភិបាល និងវិស័យសាធារណៈ' },
    description: {
      en: 'Public institutions are digitizing services while protecting sensitive citizen information. We support secure infrastructure, digital service delivery and the governance needed for accountable technology.',
      km: 'ស្ថាប័នសាធារណៈកំពុងធ្វើឌីជីថលូបនីយកម្មសេវាកម្ម ខណៈពេលការពារព័ត៌មានរសើបរបស់ពលរដ្ឋ។ យើងគាំទ្រហេដ្ឋារចនាសម្ព័ន្ធដែលមានសុវត្ថិភាព ការផ្តល់សេវាឌីជីថល និងអភិបាលកិច្ចដែលចាំបាច់សម្រាប់បច្ចេកវិទ្យាប្រកបដោយគណនេយ្យភាព។',
    },
    focus: {
      en: ['Secure e-government platforms', 'Cyber defense & monitoring', 'IT governance & documentation'],
      km: ['វេទិការដ្ឋាភិបាលអេឡិចត្រូនិកដែលមានសុវត្ថិភាព', 'ការការពារ និងតាមដានសាយប័រ', 'អភិបាលកិច្ច IT និងឯកសារ'],
    },
  },
  {
    id: 'telecom',
    icon: RadioTower,
    name: { en: 'Telecommunications', km: 'ទូរគមនាគមន៍' },
    description: {
      en: 'Operators run large, complex networks where availability is everything. We assist with network and data center engineering, security hardening and automation that helps teams operate at scale.',
      km: 'ប្រតិបត្តិករគ្រប់គ្រងបណ្តាញធំ និងស្មុគស្មាញ ដែលភាពអាចប្រើប្រាស់បានគឺសំខាន់បំផុត។ យើងជួយផ្នែកវិស្វកម្មបណ្តាញ និងមជ្ឈមណ្ឌលទិន្នន័យ ការពង្រឹងសន្តិសុខ និងស្វ័យប្រវត្តិកម្ម ដែលជួយក្រុមការងារដំណើរការក្នុងទំហំធំ។',
    },
    focus: {
      en: ['Data center & network engineering', 'Security hardening', 'Operations automation'],
      km: ['វិស្វកម្មមជ្ឈមណ្ឌលទិន្នន័យ និងបណ្តាញ', 'ការពង្រឹងសន្តិសុខ', 'ស្វ័យប្រវត្តិកម្មប្រតិបត្តិការ'],
    },
  },
  {
    id: 'healthcare',
    icon: HeartPulse,
    name: { en: 'Healthcare', km: 'សុខាភិបាល' },
    description: {
      en: 'Hospitals and clinics depend on reliable systems and confidential patient records. We help build dependable infrastructure, protect health data and keep clinical teams supported.',
      km: 'មន្ទីរពេទ្យ និងគ្លីនិកពឹងផ្អែកលើប្រព័ន្ធដែលអាចទុកចិត្តបាន និងកំណត់ត្រាអ្នកជំងឺដែលជាការសម្ងាត់។ យើងជួយកសាងហេដ្ឋារចនាសម្ព័ន្ធដែលអាចទុកចិត្តបាន ការពារទិន្នន័យសុខភាព និងគាំទ្រក្រុមគ្រូពេទ្យជានិច្ច។',
    },
    focus: {
      en: ['Reliable clinical infrastructure', 'Patient data protection', 'Backup & disaster recovery'],
      km: ['ហេដ្ឋារចនាសម្ព័ន្ធគ្លីនិកដែលអាចទុកចិត្តបាន', 'ការការពារទិន្នន័យអ្នកជំងឺ', 'ការបម្រុងទុក និងការស្តារពីគ្រោះមហន្តរាយ'],
    },
  },
  {
    id: 'education',
    icon: GraduationCap,
    name: { en: 'Education', km: 'អប់រំ' },
    description: {
      en: 'Schools and universities need secure campus networks and modern tools for learning and administration. We deliver connectivity, cloud collaboration and practical IT training for staff.',
      km: 'សាលារៀន និងសាកលវិទ្យាល័យត្រូវការបណ្តាញបរិវេណដែលមានសុវត្ថិភាព និងឧបករណ៍ទំនើបសម្រាប់ការសិក្សា និងរដ្ឋបាល។ យើងផ្តល់ការតភ្ជាប់ ការសហការលើក្លោដ និងការបណ្តុះបណ្តាល IT ជាក់ស្តែងសម្រាប់បុគ្គលិក។',
    },
    focus: {
      en: ['Campus Wi-Fi & networking', 'Microsoft 365 for education', 'Staff IT training'],
      km: ['Wi-Fi និងបណ្តាញក្នុងបរិវេណ', 'Microsoft 365 សម្រាប់ការអប់រំ', 'ការបណ្តុះបណ្តាល IT សម្រាប់បុគ្គលិក'],
    },
  },
  {
    id: 'manufacturing',
    icon: Factory,
    name: { en: 'Manufacturing', km: 'ផលិតកម្ម' },
    description: {
      en: 'Production depends on connected systems that cannot afford downtime. We help secure plant and office networks, integrate business systems and apply automation to improve efficiency.',
      km: 'ផលិតកម្មពឹងផ្អែកលើប្រព័ន្ធដែលភ្ជាប់គ្នា ហើយមិនអាចទទួលយកការរំខានបានឡើយ។ យើងជួយធានាសុវត្ថិភាពបណ្តាញរោងចក្រ និងការិយាល័យ ធ្វើសមាហរណកម្មប្រព័ន្ធអាជីវកម្ម និងអនុវត្តស្វ័យប្រវត្តិកម្មដើម្បីបង្កើនប្រសិទ្ធភាព។',
    },
    focus: {
      en: ['Plant & office network security', 'System integration', 'Process automation'],
      km: ['សន្តិសុខបណ្តាញរោងចក្រ និងការិយាល័យ', 'សមាហរណកម្មប្រព័ន្ធ', 'ស្វ័យប្រវត្តិកម្មដំណើរការ'],
    },
  },
  {
    id: 'retail',
    icon: ShoppingBag,
    name: { en: 'Retail & Commerce', km: 'លក់រាយ និងពាណិជ្ជកម្ម' },
    description: {
      en: 'Retailers need fast, secure systems across stores and online channels. We support branch connectivity, payment-environment security and AI tools that improve customer service.',
      km: 'អ្នកលក់រាយត្រូវការប្រព័ន្ធរហ័ស និងមានសុវត្ថិភាពនៅគ្រប់ហាង និងបណ្តាញអនឡាញ។ យើងគាំទ្រការតភ្ជាប់សាខា សន្តិសុខបរិស្ថានទូទាត់ប្រាក់ និងឧបករណ៍ AI ដែលធ្វើឱ្យសេវាកម្មអតិថិជនប្រសើរឡើង។',
    },
    focus: {
      en: ['Multi-branch connectivity', 'Payment environment security', 'AI customer chatbots'],
      km: ['ការតភ្ជាប់ពហុសាខា', 'សន្តិសុខបរិស្ថានទូទាត់ប្រាក់', 'AI Chatbot សម្រាប់អតិថិជន'],
    },
  },
  {
    id: 'logistics',
    icon: Truck,
    name: { en: 'Logistics', km: 'ភស្តុភារ' },
    description: {
      en: 'Logistics operations run on real-time information across warehouses, fleets and partners. We help connect sites, integrate systems and automate document-heavy workflows.',
      km: 'ប្រតិបត្តិការភស្តុភារដំណើរការដោយព័ត៌មានពេលវេលាជាក់ស្តែងនៅទូទាំងឃ្លាំង យានជំនិះ និងដៃគូ។ យើងជួយភ្ជាប់ទីតាំងនានា ធ្វើសមាហរណកម្មប្រព័ន្ធ និងធ្វើស្វ័យប្រវត្តិកម្មលំហូរការងារដែលមានឯកសារច្រើន។',
    },
    focus: {
      en: ['Multi-site networking', 'Intelligent document processing', 'Cloud & system integration'],
      km: ['បណ្តាញពហុទីតាំង', 'ដំណើរការឯកសារឆ្លាតវៃ', 'សមាហរណកម្មក្លោដ និងប្រព័ន្ធ'],
    },
  },
  {
    id: 'professional-services',
    icon: Briefcase,
    name: { en: 'Professional Services', km: 'សេវាកម្មវិជ្ជាជីវៈ' },
    description: {
      en: 'Law, accounting and consulting firms handle confidential client information every day. We provide secure collaboration, endpoint protection and responsive managed support.',
      km: 'ក្រុមហ៊ុនច្បាប់ គណនេយ្យ និងប្រឹក្សា គ្រប់គ្រងព័ត៌មានសម្ងាត់របស់អតិថិជនជារៀងរាល់ថ្ងៃ។ យើងផ្តល់ការសហការដែលមានសុវត្ថិភាព ការការពារឧបករណ៍ចុងក្រោយ និងការគាំទ្រគ្រប់គ្រងដែលឆ្លើយតបរហ័ស។',
    },
    focus: {
      en: ['Secure collaboration', 'Endpoint & email security', 'Managed helpdesk'],
      km: ['ការសហការដែលមានសុវត្ថិភាព', 'សន្តិសុខឧបករណ៍ចុងក្រោយ និងអ៊ីមែល', 'Helpdesk ដែលគ្រប់គ្រងដោយយើង'],
    },
  },
  {
    id: 'smes',
    icon: Store,
    name: { en: 'SMEs', km: 'សហគ្រាសធុនតូច និងមធ្យម' },
    description: {
      en: 'Growing businesses need enterprise-grade protection without enterprise complexity. We offer right-sized infrastructure, cloud tools, security essentials and support that grows with you.',
      km: 'អាជីវកម្មដែលកំពុងរីកចម្រើនត្រូវការការការពារកម្រិតសហគ្រាស ដោយគ្មានភាពស្មុគស្មាញ។ យើងផ្តល់ហេដ្ឋារចនាសម្ព័ន្ធទំហំសមស្រប ឧបករណ៍ក្លោដ សន្តិសុខមូលដ្ឋាន និងការគាំទ្រដែលរីកចម្រើនជាមួយអ្នក។',
    },
    focus: {
      en: ['Right-sized IT & cloud', 'Essential security controls', 'Flexible managed support'],
      km: ['IT និងក្លោដទំហំសមស្រប', 'វិធានការសន្តិសុខសំខាន់ៗ', 'ការគាំទ្រគ្រប់គ្រងដែលបត់បែន'],
    },
  },
];
