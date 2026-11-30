import { Workflow, ShieldHalf, Radar, Network, Database, Cloud, ArchiveRestore, ClipboardList, Blocks, type LucideIcon } from 'lucide-react';
import type { Localized, LocalizedList } from './types';

export interface Solution {
  id: string;
  icon: LucideIcon;
  title: Localized;
  description: Localized;
  capabilities: LocalizedList;
  /** Slug of the related service division (see services.ts). */
  service: string;
}

/** ─── SOLUTION CATEGORIES ─────────────────────────────────────────────── */
export const solutions: Solution[] = [
  {
    id: 'ai-automation',
    icon: Workflow,
    service: 'ai-solutions',
    title: { en: 'AI-Powered Business Automation', km: 'ស្វ័យប្រវត្តិកម្មអាជីវកម្មដោយ AI' },
    description: {
      en: 'Combine AI agents, chatbots and workflow automation to handle routine requests, process documents and connect business systems — with people kept in the loop.',
      km: 'រួមបញ្ចូល AI Agents, Chatbots និងស្វ័យប្រវត្តិកម្មលំហូរការងារ ដើម្បីដោះស្រាយសំណើប្រចាំថ្ងៃ ដំណើរការឯកសារ និងភ្ជាប់ប្រព័ន្ធអាជីវកម្ម ដោយមនុស្សនៅតែជាអ្នកត្រួតពិនិត្យ។',
    },
    capabilities: {
      en: ['Process discovery & use-case design', 'AI agents and chatbots', 'Document intake & extraction', 'Integration with existing systems'],
      km: ['ការស្វែងរកដំណើរការ និងរចនាករណីប្រើប្រាស់', 'AI Agents និង Chatbots', 'ការទទួល និងទាញយកទិន្នន័យពីឯកសារ', 'ការភ្ជាប់ជាមួយប្រព័ន្ធដែលមានស្រាប់'],
    },
  },
  {
    id: 'enterprise-cybersecurity',
    icon: ShieldHalf,
    service: 'cybersecurity-soc',
    title: { en: 'Enterprise Cybersecurity', km: 'សន្តិសុខសាយប័រសហគ្រាស' },
    description: {
      en: 'A layered security program covering network, endpoint, identity and data — designed from an assessment of your real risks rather than a product checklist.',
      km: 'កម្មវិធីសន្តិសុខច្រើនស្រទាប់ គ្របដណ្តប់បណ្តាញ ឧបករណ៍ចុងក្រោយ អត្តសញ្ញាណ និងទិន្នន័យ ដែលរចនាឡើងពីការវាយតម្លៃហានិភ័យពិតប្រាកដរបស់អ្នក មិនមែនពីបញ្ជីផលិតផលនោះទេ។',
    },
    capabilities: {
      en: ['Security architecture & roadmap', 'Next-generation firewall', 'Endpoint protection', 'Vulnerability & penetration testing'],
      km: ['ស្ថាបត្យកម្ម និងផែនទីបង្ហាញផ្លូវសន្តិសុខ', 'Next-Generation Firewall', 'ការការពារឧបករណ៍ចុងក្រោយ', 'ការធ្វើតេស្តភាពងាយរងគ្រោះ និងការជ្រៀតចូល'],
    },
  },
  {
    id: 'soc',
    icon: Radar,
    service: 'cybersecurity-soc',
    title: { en: 'Security Operations Center', km: 'មជ្ឈមណ្ឌលប្រតិបត្តិការសន្តិសុខ (SOC)' },
    description: {
      en: 'Design and implement SOC capabilities — log collection, SIEM correlation, use cases, playbooks and incident response processes — in-house, managed or hybrid.',
      km: 'រចនា និងដាក់ឱ្យដំណើរការសមត្ថភាព SOC — ការប្រមូលកំណត់ហេតុ ការវិភាគ SIEM ករណីប្រើប្រាស់ សៀវភៅណែនាំ និងដំណើរការឆ្លើយតបឧប្បត្តិហេតុ — ក្នុងស្ថាប័ន គ្រប់គ្រងដោយយើង ឬចម្រុះ។',
    },
    capabilities: {
      en: ['SIEM deployment & tuning', 'Detection use cases', 'Incident response playbooks', '24/7 monitoring models'],
      km: ['ការដំឡើង និងកែសម្រួល SIEM', 'ករណីប្រើប្រាស់សម្រាប់ការរកឃើញ', 'សៀវភៅណែនាំឆ្លើយតបឧប្បត្តិហេតុ', 'គំរូតាមដាន 24/7'],
    },
  },
  {
    id: 'enterprise-network',
    icon: Network,
    service: 'infrastructure-data-center',
    title: { en: 'Enterprise Network Solutions', km: 'ដំណោះស្រាយបណ្តាញសហគ្រាស' },
    description: {
      en: 'Secure, high-availability LAN, WAN, wireless and SD-WAN networks that connect headquarters, branches and the cloud.',
      km: 'បណ្តាញ LAN, WAN, ឥតខ្សែ និង SD-WAN ដែលមានសុវត្ថិភាព និងភាពអាចប្រើប្រាស់ខ្ពស់ ភ្ជាប់ទីស្នាក់ការកណ្តាល សាខា និងក្លោដ។',
    },
    capabilities: {
      en: ['Campus LAN & Wi-Fi', 'WAN & SD-WAN', 'Network segmentation', 'Monitoring & optimization'],
      km: ['LAN និង Wi-Fi ក្នុងបរិវេណ', 'WAN និង SD-WAN', 'ការបែងចែកបណ្តាញ', 'ការតាមដាន និងបង្កើនប្រសិទ្ធភាព'],
    },
  },
  {
    id: 'data-center',
    icon: Database,
    service: 'infrastructure-data-center',
    title: { en: 'Data Center Solutions', km: 'ដំណោះស្រាយមជ្ឈមណ្ឌលទិន្នន័យ' },
    description: {
      en: 'Compute, virtualization and storage platforms engineered for performance and resilience — from server rooms to full data center deployments.',
      km: 'វេទិកាម៉ាស៊ីនមេ និម្មិតកម្ម និងផ្ទុកទិន្នន័យ ដែលបានរចនាសម្រាប់ដំណើរការ និងភាពធន់ — ចាប់ពីបន្ទប់ម៉ាស៊ីនមេ រហូតដល់មជ្ឈមណ្ឌលទិន្នន័យពេញលេញ។',
    },
    capabilities: {
      en: ['Server & virtualization platforms', 'Enterprise storage', 'Hyperconverged infrastructure', 'Capacity planning'],
      km: ['វេទិកាម៉ាស៊ីនមេ និងនិម្មិតកម្ម', 'ឧបករណ៍ផ្ទុកទិន្នន័យសហគ្រាស', 'ហេដ្ឋារចនាសម្ព័ន្ធ Hyperconverged', 'ការរៀបចំផែនការសមត្ថភាព'],
    },
  },
  {
    id: 'cloud-infrastructure',
    icon: Cloud,
    service: 'cloud-digital-transformation',
    title: { en: 'Cloud Infrastructure', km: 'ហេដ្ឋារចនាសម្ព័ន្ធក្លោដ' },
    description: {
      en: 'Public, private and hybrid cloud environments designed for security and cost control, with a migration path that protects business continuity.',
      km: 'បរិស្ថានក្លោដសាធារណៈ ឯកជន និងចម្រុះ ដែលរចនាឡើងសម្រាប់សុវត្ថិភាព និងការគ្រប់គ្រងចំណាយ ជាមួយផែនការផ្ទេរដែលការពារនិរន្តរភាពអាជីវកម្ម។',
    },
    capabilities: {
      en: ['Cloud readiness assessment', 'Landing zone design', 'Workload migration', 'Cost & security governance'],
      km: ['ការវាយតម្លៃការត្រៀមខ្លួនសម្រាប់ក្លោដ', 'ការរចនា Landing Zone', 'ការផ្ទេរបន្ទុកការងារ', 'អភិបាលកិច្ចចំណាយ និងសន្តិសុខ'],
    },
  },
  {
    id: 'backup-dr',
    icon: ArchiveRestore,
    service: 'infrastructure-data-center',
    title: { en: 'Backup & Disaster Recovery', km: 'ការបម្រុងទុក និងការស្តារពីគ្រោះមហន្តរាយ' },
    description: {
      en: 'Protect critical data and recover quickly from failures or ransomware with tested backup, replication and recovery plans.',
      km: 'ការពារទិន្នន័យសំខាន់ៗ និងស្តារឡើងវិញយ៉ាងឆាប់រហ័សពីការបរាជ័យ ឬ Ransomware ជាមួយផែនការបម្រុងទុក ការចម្លង និងការស្តារដែលបានសាកល្បង។',
    },
    capabilities: {
      en: ['Backup architecture', 'Immutable & offsite copies', 'Replication & failover', 'Recovery testing'],
      km: ['ស្ថាបត្យកម្មបម្រុងទុក', 'ច្បាប់ចម្លងមិនអាចកែប្រែ និងនៅក្រៅទីតាំង', 'ការចម្លង និង Failover', 'ការសាកល្បងការស្តារ'],
    },
  },
  {
    id: 'itsm',
    icon: ClipboardList,
    service: 'managed-it-services',
    title: { en: 'IT Service Management', km: 'ការគ្រប់គ្រងសេវាកម្មព័ត៌មានវិទ្យា (ITSM)' },
    description: {
      en: 'Structured service desk, incident, change and asset management processes that make IT support measurable and accountable.',
      km: 'ដំណើរការ Service Desk ឧប្បត្តិហេតុ ការផ្លាស់ប្តូរ និងការគ្រប់គ្រងទ្រព្យសកម្ម ដែលមានរចនាសម្ព័ន្ធ ធ្វើឱ្យការគាំទ្រ IT អាចវាស់វែងបាន និងមានគណនេយ្យភាព។',
    },
    capabilities: {
      en: ['Service desk setup', 'Incident & change management', 'IT asset management', 'SLA reporting'],
      km: ['ការរៀបចំ Service Desk', 'ការគ្រប់គ្រងឧប្បត្តិហេតុ និងការផ្លាស់ប្តូរ', 'ការគ្រប់គ្រងទ្រព្យសកម្ម IT', 'របាយការណ៍ SLA'],
    },
  },
  {
    id: 'system-integration',
    icon: Blocks,
    service: 'cloud-digital-transformation',
    title: { en: 'System Integration', km: 'សមាហរណកម្មប្រព័ន្ធ' },
    description: {
      en: 'Connect applications, data and infrastructure from multiple vendors into one coherent, well-documented environment.',
      km: 'ភ្ជាប់កម្មវិធី ទិន្នន័យ និងហេដ្ឋារចនាសម្ព័ន្ធពីអ្នកផ្គត់ផ្គង់ច្រើន ទៅជាបរិស្ថានតែមួយដែលស៊ីសង្វាក់គ្នា និងមានឯកសារច្បាស់លាស់។',
    },
    capabilities: {
      en: ['Multi-vendor integration', 'API & data integration', 'Identity integration', 'Documentation & handover'],
      km: ['សមាហរណកម្មពហុអ្នកផ្គត់ផ្គង់', 'សមាហរណកម្ម API និងទិន្នន័យ', 'សមាហរណកម្មអត្តសញ្ញាណ', 'ឯកសារ និងការប្រគល់ការងារ'],
    },
  },
];
