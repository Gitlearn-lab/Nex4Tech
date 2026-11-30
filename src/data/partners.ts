import { Sparkles, ShieldCheck, Network, Server, AppWindow, type LucideIcon } from 'lucide-react';
import type { Localized } from './types';

export interface EcosystemCategory {
  id: string;
  icon: LucideIcon;
  name: Localized;
  description: Localized;
  /**
   * Technology ecosystems Nex4Tech works with or can work with.
   * IMPORTANT: these are shown as technology ecosystems only. Do not add
   * words such as "Partner", "Gold", "Authorized reseller" or "Certified"
   * unless you hold that status in writing from the vendor.
   */
  vendors: string[];
}

export const ecosystems: EcosystemCategory[] = [
  {
    id: 'ai-cloud',
    icon: Sparkles,
    name: { en: 'AI & Cloud Technology', km: 'បច្ចេកវិទ្យា AI និងក្លោដ' },
    description: {
      en: 'Hyperscale cloud platforms and AI services for building intelligent, scalable solutions.',
      km: 'វេទិកាក្លោដខ្នាតធំ និងសេវាកម្ម AI សម្រាប់កសាងដំណោះស្រាយឆ្លាតវៃ និងអាចពង្រីកបាន។',
    },
    vendors: ['Microsoft Azure', 'Amazon Web Services (AWS)', 'Google Cloud', 'OpenAI', 'Anthropic'],
  },
  {
    id: 'cybersecurity',
    icon: ShieldCheck,
    name: { en: 'Cybersecurity', km: 'សន្តិសុខសាយប័រ' },
    description: {
      en: 'Firewall, endpoint, SIEM and security operations technologies for layered defense.',
      km: 'បច្ចេកវិទ្យា Firewall, Endpoint, SIEM និងប្រតិបត្តិការសន្តិសុខ សម្រាប់ការការពារច្រើនស្រទាប់។',
    },
    vendors: ['Fortinet', 'Palo Alto Networks', 'Cisco Security', 'Microsoft Security', 'Splunk', 'Wazuh'],
  },
  {
    id: 'networking',
    icon: Network,
    name: { en: 'Networking', km: 'បណ្តាញ' },
    description: {
      en: 'Enterprise switching, routing, wireless and SD-WAN platforms.',
      km: 'វេទិកា Switching, Routing, ឥតខ្សែ និង SD-WAN សម្រាប់សហគ្រាស។',
    },
    vendors: ['Cisco', 'Aruba (HPE)', 'Juniper Networks', 'Ubiquiti', 'MikroTik'],
  },
  {
    id: 'infrastructure',
    icon: Server,
    name: { en: 'Infrastructure', km: 'ហេដ្ឋារចនាសម្ព័ន្ធ' },
    description: {
      en: 'Server, storage, virtualization and data protection platforms.',
      km: 'វេទិកាម៉ាស៊ីនមេ ផ្ទុកទិន្នន័យ និម្មិតកម្ម និងការការពារទិន្នន័យ។',
    },
    vendors: ['Dell Technologies', 'HPE', 'Lenovo', 'VMware', 'Veeam', 'Nutanix'],
  },
  {
    id: 'enterprise-software',
    icon: AppWindow,
    name: { en: 'Enterprise Software', km: 'កម្មវិធីសហគ្រាស' },
    description: {
      en: 'Productivity, collaboration and business application platforms.',
      km: 'វេទិកាផលិតភាព ការសហការ និងកម្មវិធីអាជីវកម្ម។',
    },
    vendors: ['Microsoft 365', 'Google Workspace', 'Red Hat', 'Linux', 'Atlassian'],
  },
];
