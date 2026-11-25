/* Clinic settings and link helpers (edit here). Nothing is stored or sent
   anywhere except when the visitor taps a WhatsApp / email / phone link. */

import { DOMAINS, type DomainKey } from './domains';

export const CLINIC = {
  name: 'Sema Better Life',
  whatsapp: '919746639774', // country code + number, digits only
  phoneDisplay: '+91 97466 39774',
  phoneHref: 'tel:+919746639774',
  email: 'Samalifecounselingservices@gmail.com',
} as const;

export const waLink = (text: string) =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body?: string) =>
  `mailto:${CLINIC.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

/* Pre-written WhatsApp messages */
export const WA_TEXT = {
  general: `Hello ${CLINIC.name}, I found your website and would like to know more about your services.`,
  learning: `Hello ${CLINIC.name}, I'd like to know more about the Learning Support Hub for my child. Could you please share the details?`,
  corporate: `Hello ${CLINIC.name}, I'm reaching out on behalf of my organisation. We're interested in your Corporate Wellness programmes and would like to discuss a proposal.`,
  academy: `Hello ${CLINIC.name}, I'm interested in the Better Life Academy. Could you share details of upcoming courses and programmes?`,
  question: `Hello ${CLINIC.name}, I have a few questions before booking a session.`,
} as const;

export const waServiceText = (domain: DomainKey) =>
  `Hello ${CLINIC.name}, I'd like to know more about your ${DOMAINS[domain].label} services.`;

export const waCourseText = (course: string) =>
  `Hello ${CLINIC.name}, I'm interested in the "${course}" programme at the Better Life Academy. Could you share details of upcoming batches, duration and fees?`;

export const waDoctorText = (doctorName: string) =>
  `Hello ${CLINIC.name}, I'd like to book a session with ${doctorName}. Could you share the available slots?`;

export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');
