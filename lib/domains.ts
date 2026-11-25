import type { IconName } from '@/components/Icon';

export type DomainKey = 'mental' | 'child' | 'corporate' | 'parenting' | 'academy';

export type Domain = {
  label: string;
  short: string;
  icon: IconName;
  /** Avatar gradient colours */
  a1: string;
  a2: string;
};

export const DOMAINS: Record<DomainKey, Domain> = {
  mental: { label: 'Mental Health & Counselling', short: 'Mental Health', icon: 'chat', a1: '#1B5A54', a2: '#6FAE9E' },
  child: { label: 'Child Development & Learning Support', short: 'Child Development', icon: 'sprout', a1: '#C9821C', a2: '#F2C76B' },
  corporate: { label: 'Corporate Wellness', short: 'Corporate Wellness', icon: 'briefcase', a1: '#36578A', a2: '#93AED6' },
  parenting: { label: 'Parenting & Educational Programmes', short: 'Parenting & Education', icon: 'users', a1: '#C9573E', a2: '#F2A98F' },
  academy: { label: 'Better Life Academy', short: 'Academy', icon: 'cap', a1: '#6A4D9C', a2: '#B9A6DD' },
};

export const DOMAIN_KEYS = Object.keys(DOMAINS) as DomainKey[];

export const isDomainKey = (k: string): k is DomainKey => k in DOMAINS;
