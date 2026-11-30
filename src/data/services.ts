import { BrainCircuit, ShieldCheck, Server, CloudCog, MonitorCheck, Wrench, Compass, type LucideIcon } from 'lucide-react';
import type { Localized, LocalizedList } from './types';

export interface Service {
  /** URL slug: /services/<slug> */
  slug: string;
  icon: LucideIcon;
  title: Localized;
  short: Localized;
  description: Localized;
  items: LocalizedList;
  benefits: LocalizedList;
}

/**
 * ─── SERVICE DIVISIONS ──────────────────────────────────────────────────
 * Edit, add or reorder services here. Each service automatically gets a card
 * on the Home and Services pages, an entry in the navigation dropdown, an
 * option in the contact form and its own page at /services/<slug>.
 */
export const services: Service[] = [
  {
    slug: 'ai-solutions',
    icon: BrainCircuit,
    title: { en: 'AI Solutions & Automation', km: 'ដំណោះស្រាយ AI និងស្វ័យប្រវត្តិកម្ម' },
    short: {
      en: 'Put artificial intelligence to work across your operations — from intelligent assistants to end-to-end workflow automation.',
      km: 'អនុវត្តបញ្ញាសិប្បនិម្មិតក្នុងប្រតិបត្តិការរបស់អ្នក ចាប់ពីជំនួយការឆ្លាតវៃ រហូតដល់ស្វ័យប្រវត្តិកម្មលំហូរការងារពេញលេញ។',
    },
    description: {
      en: 'We help organizations move from AI interest to measurable results. Our team assesses where AI creates real business value, designs solutions that fit your data and processes, and implements them securely — integrated with the systems your people already use. Every solution is built with governance, data protection and long-term maintainability in mind.',
      km: 'យើងជួយស្ថាប័ននានាផ្លាស់ប្តូរពីចំណាប់អារម្មណ៍លើ AI ទៅជាលទ្ធផលដែលអាចវាស់វែងបាន។ ក្រុមការងាររបស់យើងវាយតម្លៃថាតើ AI អាចបង្កើតតម្លៃអាជីវកម្មពិតប្រាកដនៅត្រង់ណា រចនាដំណោះស្រាយដែលសមស្របនឹងទិន្នន័យ និងដំណើរការរបស់អ្នក ហើយអនុវត្តវាដោយសុវត្ថិភាព និងភ្ជាប់ជាមួយប្រព័ន្ធដែលបុគ្គលិករបស់អ្នកកំពុងប្រើប្រាស់។ ដំណោះស្រាយនីមួយៗត្រូវបានកសាងដោយគិតគូរពីអភិបាលកិច្ច ការការពារទិន្នន័យ និងការថែទាំរយៈពេលវែង។',
    },
    items: {
      en: ['AI consulting', 'AI implementation', 'AI agents', 'AI chatbots', 'Workflow automation', 'Intelligent document processing', 'Custom AI applications', 'AI integration'],
      km: ['ការប្រឹក្សាយោបល់ផ្នែក AI', 'ការអនុវត្ត AI', 'AI Agents', 'AI Chatbots', 'ស្វ័យប្រវត្តិកម្មលំហូរការងារ', 'ដំណើរការឯកសារឆ្លាតវៃ', 'កម្មវិធី AI តាមតម្រូវការ', 'ការធ្វើសមាហរណកម្ម AI'],
    },
    benefits: {
      en: ['Reduce manual, repetitive work', 'Faster, more consistent decisions', 'Better customer and employee experience', 'Secure, governed use of AI'],
      km: ['កាត់បន្ថយការងារដដែលៗដោយដៃ', 'ការសម្រេចចិត្តលឿន និងស្ថិរភាពជាងមុន', 'បទពិសោធន៍ល្អប្រសើរសម្រាប់អតិថិជន និងបុគ្គលិក', 'ការប្រើប្រាស់ AI ប្រកបដោយសុវត្ថិភាព និងការគ្រប់គ្រង'],
    },
  },
  {
    slug: 'cybersecurity-soc',
    icon: ShieldCheck,
    title: { en: 'Cybersecurity & SOC Services', km: 'សន្តិសុខសាយប័រ និងសេវាកម្ម SOC' },
    short: {
      en: 'Protect, detect and respond — security architecture, monitoring and Security Operations Center capabilities built around your risks.',
      km: 'ការពារ រកឃើញ និងឆ្លើយតប — ស្ថាបត្យកម្មសន្តិសុខ ការតាមដាន និងសមត្ថភាពមជ្ឈមណ្ឌលប្រតិបត្តិការសន្តិសុខ (SOC) ផ្អែកលើហានិភ័យរបស់អ្នក។',
    },
    description: {
      en: 'Cyber threats evolve every day. We help you build a layered defense: we assess your exposure, design a security architecture aligned to your business, deploy the right controls, and establish the monitoring and response processes needed to detect and contain incidents quickly. From a first vulnerability assessment to a full SOC implementation, we scale with your security maturity.',
      km: 'ការគំរាមកំហែងតាមប្រព័ន្ធអ៊ីនធឺណិតវិវត្តជារៀងរាល់ថ្ងៃ។ យើងជួយអ្នកកសាងការការពារជាច្រើនស្រទាប់៖ វាយតម្លៃចំណុចងាយរងគ្រោះ រចនាស្ថាបត្យកម្មសន្តិសុខស្របតាមអាជីវកម្ម ដាក់ឱ្យប្រើប្រាស់វិធានការត្រួតពិនិត្យត្រឹមត្រូវ និងបង្កើតដំណើរការតាមដាន និងឆ្លើយតប ដើម្បីរកឃើញ និងទប់ស្កាត់ឧប្បត្តិហេតុបានយ៉ាងឆាប់រហ័ស។ ចាប់ពីការវាយតម្លៃភាពងាយរងគ្រោះដំបូង រហូតដល់ការដាក់ឱ្យដំណើរការ SOC ពេញលេញ យើងរីកចម្រើនទៅតាមកម្រិតសន្តិសុខរបស់អ្នក។',
    },
    items: {
      en: ['SOC implementation', 'SIEM deployment', 'Security monitoring', 'Vulnerability assessment', 'Penetration testing', 'Firewall implementation', 'Endpoint security', 'Incident response', 'Security architecture'],
      km: ['ការដាក់ឱ្យដំណើរការ SOC', 'ការដំឡើង SIEM', 'ការតាមដានសន្តិសុខ', 'ការវាយតម្លៃភាពងាយរងគ្រោះ', 'ការធ្វើតេស្តជ្រៀតចូល (Penetration Testing)', 'ការដំឡើងជញ្ជាំងភ្លើង (Firewall)', 'សន្តិសុខឧបករណ៍ចុងក្រោយ (Endpoint)', 'ការឆ្លើយតបឧប្បត្តិហេតុ', 'ស្ថាបត្យកម្មសន្តិសុខ'],
    },
    benefits: {
      en: ['Earlier detection of threats', 'Reduced risk of breaches and downtime', 'Clear visibility across your environment', 'Stronger compliance readiness'],
      km: ['រកឃើញការគំរាមកំហែងបានលឿនជាងមុន', 'កាត់បន្ថយហានិភ័យនៃការលេចធ្លាយ និងការរំខានប្រព័ន្ធ', 'មើលឃើញច្បាស់លាស់ទូទាំងប្រព័ន្ធរបស់អ្នក', 'ត្រៀមខ្លួនកាន់តែប្រសើរសម្រាប់ការអនុលោមតាមបទប្បញ្ញត្តិ'],
    },
  },
  {
    slug: 'infrastructure-data-center',
    icon: Server,
    title: { en: 'IT Infrastructure & Data Center', km: 'ហេដ្ឋារចនាសម្ព័ន្ធព័ត៌មានវិទ្យា និងមជ្ឈមណ្ឌលទិន្នន័យ' },
    short: {
      en: 'Reliable, high-performance networks, servers, storage and data center environments designed for growth.',
      km: 'បណ្តាញ ម៉ាស៊ីនមេ ឧបករណ៍ផ្ទុកទិន្នន័យ និងមជ្ឈមណ្ឌលទិន្នន័យដែលអាចទុកចិត្តបាន មានដំណើរការខ្ពស់ និងរចនាឡើងសម្រាប់ការរីកចម្រើន។',
    },
    description: {
      en: 'Your infrastructure is the foundation of every digital service you deliver. We design, deploy and optimize enterprise networks, compute, virtualization and storage platforms that are resilient, secure and ready to scale. Our engineers follow structured implementation practices with documentation and handover, so your team stays in control.',
      km: 'ហេដ្ឋារចនាសម្ព័ន្ធរបស់អ្នកគឺជាគ្រឹះនៃរាល់សេវាកម្មឌីជីថលដែលអ្នកផ្តល់ជូន។ យើងរចនា ដំឡើង និងបង្កើនប្រសិទ្ធភាពបណ្តាញសហគ្រាស ម៉ាស៊ីនមេ និម្មិតកម្ម (Virtualization) និងប្រព័ន្ធផ្ទុកទិន្នន័យ ដែលមានភាពធន់ សុវត្ថិភាព និងត្រៀមរួចជាស្រេចសម្រាប់ការពង្រីក។ វិស្វកររបស់យើងអនុវត្តតាមដំណើរការដែលមានរចនាសម្ព័ន្ធច្បាស់លាស់ ព្រមទាំងឯកសារ និងការប្រគល់ការងារ ដើម្បីឱ្យក្រុមរបស់អ្នកនៅតែគ្រប់គ្រងបាន។',
    },
    items: {
      en: ['Enterprise networking', 'Server implementation', 'Virtualization', 'Storage solutions', 'Data center deployment', 'Backup and recovery', 'Network security', 'Infrastructure optimization'],
      km: ['បណ្តាញសហគ្រាស', 'ការដំឡើងម៉ាស៊ីនមេ (Server)', 'និម្មិតកម្ម (Virtualization)', 'ដំណោះស្រាយផ្ទុកទិន្នន័យ', 'ការដំឡើងមជ្ឈមណ្ឌលទិន្នន័យ', 'ការបម្រុងទុក និងការស្តារទិន្នន័យ', 'សន្តិសុខបណ្តាញ', 'ការបង្កើនប្រសិទ្ធភាពហេដ្ឋារចនាសម្ព័ន្ធ'],
    },
    benefits: {
      en: ['Higher availability and performance', 'Infrastructure that scales with demand', 'Lower operating complexity', 'Protected data and faster recovery'],
      km: ['ភាពអាចប្រើប្រាស់បាន និងដំណើរការខ្ពស់ជាងមុន', 'ហេដ្ឋារចនាសម្ព័ន្ធដែលពង្រីកតាមតម្រូវការ', 'កាត់បន្ថយភាពស្មុគស្មាញក្នុងប្រតិបត្តិការ', 'ទិន្នន័យត្រូវបានការពារ និងការស្តារលឿនជាងមុន'],
    },
  },
  {
    slug: 'cloud-digital-transformation',
    icon: CloudCog,
    title: { en: 'Cloud & Digital Transformation', km: 'ក្លោដ និងការផ្លាស់ប្តូរឌីជីថល' },
    short: {
      en: 'Modernize with confidence — cloud migration, hybrid cloud, Microsoft 365 and connected business systems.',
      km: 'ធ្វើទំនើបកម្មដោយទំនុកចិត្ត — ការផ្ទេរទៅក្លោដ ក្លោដចម្រុះ (Hybrid Cloud) Microsoft 365 និងប្រព័ន្ធអាជីវកម្មដែលភ្ជាប់គ្នា។',
    },
    description: {
      en: 'Digital transformation is about more than moving servers. We help you choose the right mix of cloud and on-premises platforms, migrate workloads safely, modernize collaboration with Microsoft 365, and connect your applications so information flows where it is needed. The result is a more agile, cost-aware and secure technology environment.',
      km: 'ការផ្លាស់ប្តូរឌីជីថលមិនមែនត្រឹមតែការផ្លាស់ទីម៉ាស៊ីនមេនោះទេ។ យើងជួយអ្នកជ្រើសរើសការរួមបញ្ចូលគ្នាដ៏សមស្របរវាងក្លោដ និងប្រព័ន្ធក្នុងស្ថាប័ន ផ្ទេរបន្ទុកការងារដោយសុវត្ថិភាព ធ្វើទំនើបកម្មការសហការជាមួយ Microsoft 365 និងភ្ជាប់កម្មវិធីនានា ដើម្បីឱ្យព័ត៌មានហូរទៅកាន់កន្លែងដែលត្រូវការ។ លទ្ធផលគឺបរិស្ថានបច្ចេកវិទ្យាដែលរហ័សរហួន សន្សំសំចៃ និងមានសុវត្ថិភាពជាងមុន។',
    },
    items: {
      en: ['Cloud migration', 'Microsoft 365', 'Hybrid cloud', 'Cloud infrastructure', 'System integration', 'Digital transformation', 'Business process automation'],
      km: ['ការផ្ទេរទៅកាន់ក្លោដ', 'Microsoft 365', 'ក្លោដចម្រុះ (Hybrid Cloud)', 'ហេដ្ឋារចនាសម្ព័ន្ធក្លោដ', 'សមាហរណកម្មប្រព័ន្ធ', 'ការផ្លាស់ប្តូរឌីជីថល', 'ស្វ័យប្រវត្តិកម្មដំណើរការអាជីវកម្ម'],
    },
    benefits: {
      en: ['Greater agility and remote readiness', 'Predictable, optimized IT costs', 'Modern collaboration for every team', 'Connected systems and cleaner data'],
      km: ['ភាពរហ័សរហួន និងការត្រៀមសម្រាប់ការងារពីចម្ងាយ', 'ចំណាយ IT ដែលអាចព្យាករបាន និងមានប្រសិទ្ធភាព', 'ការសហការទំនើបសម្រាប់គ្រប់ក្រុមការងារ', 'ប្រព័ន្ធភ្ជាប់គ្នា និងទិន្នន័យកាន់តែត្រឹមត្រូវ'],
    },
  },
  {
    slug: 'managed-it-services',
    icon: MonitorCheck,
    title: { en: 'Managed IT Services', km: 'សេវាកម្មគ្រប់គ្រងព័ត៌មានវិទ្យា' },
    short: {
      en: 'Proactive management, monitoring and support of your IT and security operations under clear service levels.',
      km: 'ការគ្រប់គ្រង ការតាមដាន និងការគាំទ្រប្រតិបត្តិការ IT និងសន្តិសុខរបស់អ្នកជាមុន ក្រោមកម្រិតសេវាកម្មច្បាស់លាស់។',
    },
    description: {
      en: 'Let your team focus on the business while we keep technology running. Our managed services combine continuous monitoring, preventive maintenance, administration and responsive support, delivered under agreed service levels. You gain predictable costs, documented operations and a partner accountable for the health of your environment.',
      km: 'ទុកឱ្យក្រុមការងាររបស់អ្នកផ្តោតលើអាជីវកម្ម ខណៈដែលយើងធានាថាបច្ចេកវិទ្យាដំណើរការជានិច្ច។ សេវាកម្មគ្រប់គ្រងរបស់យើងរួមបញ្ចូលការតាមដានជាប្រចាំ ការថែទាំបង្ការ ការគ្រប់គ្រងប្រព័ន្ធ និងការគាំទ្រឆ្លើយតបរហ័ស ដែលផ្តល់ជូនក្រោមកម្រិតសេវាកម្មដែលបានព្រមព្រៀង។ អ្នកទទួលបានចំណាយដែលអាចព្យាករបាន ប្រតិបត្តិការដែលមានឯកសារច្បាស់លាស់ និងដៃគូដែលទទួលខុសត្រូវចំពោះសុខភាពប្រព័ន្ធរបស់អ្នក។',
    },
    items: {
      en: ['Managed infrastructure', 'Managed cybersecurity', 'Network monitoring', 'System administration', 'IT outsourcing', 'Helpdesk management', 'Preventive maintenance', 'SLA-based support'],
      km: ['ការគ្រប់គ្រងហេដ្ឋារចនាសម្ព័ន្ធ', 'ការគ្រប់គ្រងសន្តិសុខសាយប័រ', 'ការតាមដានបណ្តាញ', 'ការគ្រប់គ្រងប្រព័ន្ធ', 'ការជួលសេវាកម្ម IT ពីខាងក្រៅ', 'ការគ្រប់គ្រង Helpdesk', 'ការថែទាំបង្ការ', 'ការគាំទ្រផ្អែកលើ SLA'],
    },
    benefits: {
      en: ['Fewer outages through proactive care', 'Predictable monthly IT costs', 'Access to specialist skills on demand', 'Accountability through clear SLAs'],
      km: ['ការរំខានតិចជាងមុនតាមរយៈការថែទាំជាមុន', 'ចំណាយ IT ប្រចាំខែដែលអាចព្យាករបាន', 'ទទួលបានជំនាញឯកទេសនៅពេលត្រូវការ', 'ការទទួលខុសត្រូវតាមរយៈ SLA ច្បាស់លាស់'],
    },
  },
  {
    slug: 'it-implementation-support',
    icon: Wrench,
    title: { en: 'IT Implementation & Support', km: 'ការអនុវត្ត និងការគាំទ្រព័ត៌មានវិទ្យា' },
    short: {
      en: 'Structured project delivery and dependable onsite and remote support for your people and systems.',
      km: 'ការអនុវត្តគម្រោងប្រកបដោយរចនាសម្ព័ន្ធ និងការគាំទ្រនៅនឹងកន្លែង និងពីចម្ងាយ ដែលអាចទុកចិត្តបាន សម្រាប់បុគ្គលិក និងប្រព័ន្ធរបស់អ្នក។',
    },
    description: {
      en: 'Good technology only delivers value when it is implemented properly. We plan and execute IT projects with clear scope, timelines and quality checks — from hardware installation and network deployment to software rollout. After go-live, our service desk and field engineers provide remote and onsite support, including annual maintenance contracts.',
      km: 'បច្ចេកវិទ្យាល្អផ្តល់តម្លៃបានលុះត្រាតែវាត្រូវបានអនុវត្តត្រឹមត្រូវ។ យើងរៀបចំផែនការ និងអនុវត្តគម្រោង IT ដោយមានវិសាលភាព កាលវិភាគ និងការត្រួតពិនិត្យគុណភាពច្បាស់លាស់ — ចាប់ពីការដំឡើងផ្នែករឹង និងបណ្តាញ រហូតដល់ការដាក់ឱ្យប្រើប្រាស់កម្មវិធី។ បន្ទាប់ពីដាក់ឱ្យដំណើរការ ផ្នែកសេវាកម្ម និងវិស្វកររបស់យើងផ្តល់ការគាំទ្រពីចម្ងាយ និងនៅនឹងកន្លែង រួមទាំងកិច្ចសន្យាថែទាំប្រចាំឆ្នាំ។',
    },
    items: {
      en: ['IT project implementation', 'Hardware installation', 'Network deployment', 'Software installation', 'Remote support', 'Onsite support', 'Service desk', 'Annual maintenance contracts'],
      km: ['ការអនុវត្តគម្រោង IT', 'ការដំឡើងផ្នែករឹង', 'ការដំឡើងបណ្តាញ', 'ការដំឡើងកម្មវិធី', 'ការគាំទ្រពីចម្ងាយ', 'ការគាំទ្រនៅនឹងកន្លែង', 'ផ្នែកសេវាកម្ម (Service Desk)', 'កិច្ចសន្យាថែទាំប្រចាំឆ្នាំ'],
    },
    benefits: {
      en: ['Projects delivered on scope and schedule', 'Professional installation and documentation', 'Fast response when users need help', 'Continuity through maintenance contracts'],
      km: ['គម្រោងបញ្ចប់តាមវិសាលភាព និងកាលវិភាគ', 'ការដំឡើង និងឯកសារប្រកបដោយវិជ្ជាជីវៈ', 'ការឆ្លើយតបរហ័សនៅពេលអ្នកប្រើប្រាស់ត្រូវការជំនួយ', 'និរន្តរភាពតាមរយៈកិច្ចសន្យាថែទាំ'],
    },
  },
  {
    slug: 'it-consulting',
    icon: Compass,
    title: { en: 'IT Consulting & Professional Services', km: 'ការប្រឹក្សា និងសេវាកម្មវិជ្ជាជីវៈព័ត៌មានវិទ្យា' },
    short: {
      en: 'Independent advice, assessments and roadmaps that align technology investment with business strategy.',
      km: 'ដំបូន្មាន ការវាយតម្លៃ និងផែនទីបង្ហាញផ្លូវ ដែលតម្រឹមការវិនិយោគបច្ចេកវិទ្យាជាមួយយុទ្ធសាស្ត្រអាជីវកម្ម។',
    },
    description: {
      en: 'Make technology decisions with clarity. Our consultants review your current environment, identify risks and opportunities, and translate business goals into a practical technology strategy and roadmap. We support governance, enterprise architecture and documentation, and we train your teams so knowledge stays inside your organization.',
      km: 'ធ្វើការសម្រេចចិត្តផ្នែកបច្ចេកវិទ្យាដោយភាពច្បាស់លាស់។ អ្នកប្រឹក្សារបស់យើងពិនិត្យបរិស្ថានបច្ចុប្បន្នរបស់អ្នក កំណត់ហានិភ័យ និងឱកាស ហើយបកប្រែគោលដៅអាជីវកម្មទៅជាយុទ្ធសាស្ត្រ និងផែនទីបង្ហាញផ្លូវបច្ចេកវិទ្យាដែលអាចអនុវត្តបាន។ យើងគាំទ្រអភិបាលកិច្ច ស្ថាបត្យកម្មសហគ្រាស និងការរៀបចំឯកសារ ព្រមទាំងបណ្តុះបណ្តាលក្រុមការងាររបស់អ្នក ដើម្បីឱ្យចំណេះដឹងនៅជាប់ក្នុងស្ថាប័ន។',
    },
    items: {
      en: ['IT consulting', 'Infrastructure assessment', 'IT strategy', 'Enterprise architecture', 'IT governance', 'Technology roadmap', 'Technical documentation', 'IT training'],
      km: ['ការប្រឹក្សាយោបល់ IT', 'ការវាយតម្លៃហេដ្ឋារចនាសម្ព័ន្ធ', 'យុទ្ធសាស្ត្រ IT', 'ស្ថាបត្យកម្មសហគ្រាស', 'អភិបាលកិច្ច IT', 'ផែនទីបង្ហាញផ្លូវបច្ចេកវិទ្យា', 'ឯកសារបច្ចេកទេស', 'ការបណ្តុះបណ្តាល IT'],
    },
    benefits: {
      en: ['Technology aligned with business goals', 'Informed, lower-risk investment decisions', 'Clear governance and documentation', 'Stronger in-house capability'],
      km: ['បច្ចេកវិទ្យាស្របតាមគោលដៅអាជីវកម្ម', 'ការសម្រេចចិត្តវិនិយោគដែលមានព័ត៌មានគ្រប់គ្រាន់ និងហានិភ័យទាប', 'អភិបាលកិច្ច និងឯកសារច្បាស់លាស់', 'សមត្ថភាពផ្ទៃក្នុងកាន់តែរឹងមាំ'],
    },
  },
];

export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug);
