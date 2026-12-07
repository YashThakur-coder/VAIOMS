export interface NavLinkItem {
  name: string;
  path: string;
  matchPaths?: string[];
}

export interface TechSubmenuItem {
  label: string;
  path: string;
}

export interface TechCategoryItem {
  name: string;
  path: string;
  tagline: string;
  items: TechSubmenuItem[];
}

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { name: 'Products', path: '/products' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/' },
  { name: 'Partners', path: '/' },
  {
    name: 'Trainings',
    path: '/training',
    matchPaths: ['/training', '/trainings', '/lms', '/certification'],
  },
  { name: 'Applications', path: '/' },
  { name: 'Investments', path: '/' },
];

export const UNIFIED_CONTACT_LINK = {
  label: 'Contact Us / Support',
  path: '/contact',
  matchPaths: ['/contact', '/support'],
};

export const TECH_CATEGORIES: TechCategoryItem[] = [
  {
    name: 'Quantum',
    path: '/quantum',
    tagline: 'Quantum Systems',
    items: [
      { label: 'Quantum Infrastructure', path: '/quantum' },
      { label: 'Quantum Security', path: '/quantum' },
      { label: 'Quantum Networking', path: '/quantum' },
      { label: 'Enterprise Systems', path: '/quantum' },
      { label: 'Quantum Roadmap', path: '/quantum' },
    ],
  },
  {
    name: 'AI Systems',
    path: '/ai',
    tagline: 'Artificial Intelligence',
    items: [
      { label: 'AI Agents', path: '/ai' },
      { label: 'Enterprise AI', path: '/ai' },
      { label: 'Generative AI Platform', path: '/ai' },
      { label: 'Automation Systems', path: '/ai' },
      { label: 'Computer Vision & Digital Twins', path: '/ai' },
    ],
  },
  {
    name: 'Telecom',
    path: '/telecom',
    tagline: 'Next-Gen Connectivity',
    items: [
      { label: '4G Infrastructure', path: '/telecom' },
      { label: '5G Intelligent Networks', path: '/telecom' },
      { label: '6G Innovation Systems', path: '/telecom' },
      { label: 'NTN Connectivity', path: '/telecom' },
      { label: 'Private Networks', path: '/telecom' },
    ],
  },
  {
    name: 'Security',
    path: '/security',
    tagline: 'Zero-Trust Defense',
    items: [
      { label: 'Cybersecurity', path: '/security' },
      { label: 'Telecom Security', path: '/security' },
      { label: 'AI Security', path: '/security' },
      { label: 'Cloud Security', path: '/security' },
      { label: 'Infrastructure Protection', path: '/security' },
    ],
  },
  {
    name: 'Real Estate',
    path: '/real-estate',
    tagline: 'Smart PropTech',
    items: [
      { label: 'Luxury Property Listings', path: '/real-estate' },
      { label: 'Commercial Spaces', path: '/real-estate' },
      { label: 'Smart Property Search', path: '/real-estate' },
      { label: 'Virtual Property Tours', path: '/real-estate' },
      { label: 'Investment Analytics', path: '/real-estate' },
    ],
  },
];
