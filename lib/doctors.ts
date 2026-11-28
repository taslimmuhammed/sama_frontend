/* =========================================================================
   Sama Better Life — Specialist directory
   -------------------------------------------------------------------------
   The centre's team, from "Sama Better Life – Team Details".
   Only fill in what is known: optional fields that are left out are simply
   not shown on the card or in the profile.

   Fields
   - id       unique, lowercase, no spaces (used for booking links)
   - name     display name
   - role     job title shown on the card
   - qual     optional qualifications line
   - exp      optional years of experience (number)
   - domains  one or more of: mental | child | corporate | parenting | academy
              (the FIRST one is the primary domain and sets the card colour)
   - focus    areas of focus (first 3 appear on the card, all in the profile)
   - langs    optional languages spoken
   - modes    any of: "In-clinic", "Online", "Phone"
   - bio      optional short paragraph for the profile pop-up
   - photo    optional, e.g. "/assets/team/jasira.jpg" (put the file in
              public/assets/team; square works best). Without a photo, the
              card shows the person's initials.
   ========================================================================= */

import type { DomainKey } from './domains';

export type Doctor = {
  id: string;
  name: string;
  role: string;
  qual?: string;
  exp?: number;
  domains: [DomainKey, ...DomainKey[]];
  focus: string[];
  langs?: string[];
  modes: Array<'In-clinic' | 'Online' | 'Phone'>;
  bio?: string;
  photo?: string;
};

export const DOCTORS: Doctor[] = [
  {
    id: 'ruksana',
    name: 'Ruksana Muhammed Thaivalappil',
    role: 'Managing Director & Consultant Psychologist',
    qual: "Master's in Clinical & Counselling Psychology",
    exp: 8,
    domains: ['mental', 'parenting'],
    focus: ['Stress management', 'Emotional & behavioural challenges', 'Psychotherapy', 'Mindfulness & relaxation'],
    modes: ['In-clinic', 'Online'],
    bio: 'Ruksana has 8 years of experience in the Clinical Psychology and previously practised at IQRAA International Hospital and Research Centre, Calicut. She supports children, adolescents and adults with stress and emotional and behavioural challenges, using evidence-based psychotherapy, relaxation and mindfulness in a safe, supportive space.',
    photo: '/assets/team/ruksana.jpg',
  },
  {
    id: 'abdul-salman',
    name: 'Abdul Salman Chalil',
    role: 'Clinical Leader & Clinical Psychologist',
    qual: 'Licensed Clinical Psychologist & Psychotherapist',
    exp: 13,
    domains: ['mental', 'child', 'parenting', 'corporate'],
    focus: ['Child & adolescent mental health', 'Behavioural therapy', 'Psychological assessment', 'CBT & DBT', 'Mindfulness'],
    modes: ['In-clinic', 'Online'],
    bio: 'Abdul Salman has over 13 years of hospital experience across India and the UAE, including 8 years in the UAE. He specialises in child and adolescent mental health, behavioural therapy and psychological assessment, and uses CBT, DBT and mindfulness to help children and families with emotional, behavioural and learning challenges. He also supports the wellbeing of healthcare professionals and is active in mental health research and training.',
    photo: '/assets/team/abdul-salman.jpg',
  },
  {
    id: 'manju',
    name: 'Manju',
    role: 'Clinical Psychologist',
    qual: 'Licensed Clinical Psychologist · PhD Scholar',
    exp: 14,
    domains: ['mental', 'child', 'parenting', 'corporate', 'academy'],
    focus: ['Child & adolescent mental health', 'Anxiety', 'Parenting & family wellbeing', 'Couple & relationship therapy', 'Stress management & mindfulness', 'Theatre-based & experiential therapy'],
    modes: ['In-clinic', 'Online'],
    bio: 'Manju has 14 years of experience in mental health, working with individuals, couples and families on child and adolescent concerns, anxiety, parenting and relationships. She also runs workshops on stress, communication and emotional wellbeing that use theatre, movement and mindfulness, and believes mental health care should be accessible and free from stigma.',
    photo: '/assets/team/manju.jpg',
  },
  {
    id: 'jasira',
    name: 'Jasira',
    role: 'Special Educator',
    qual: 'Learning Support · Former school principal',
    exp: 9,
    domains: ['child', 'parenting'],
    focus: ['Special & inclusive education', 'Individual education plans', 'Behavioural support', 'Communication & social skills', 'Academic & life skills', 'Parent & teacher guidance'],
    modes: ['In-clinic'],
    bio: 'Jasira has 9 years of experience as a special educator and school principal. She supports children with intellectual and developmental disabilities through individual education plans, personalised teaching and positive behaviour support, building academic, social, communication and daily living skills. She works closely with parents, teachers and therapists.',
    photo: '/assets/team/jasira.jpg',
  },
  {
    id: 'neethu',
    name: 'Neethu V K',
    role: 'Special Educator',
    qual: 'Child Development & Individualised Learning Support',
    exp: 14,
    domains: ['child', 'parenting'],
    focus: ['Individualised learning support', 'Child-centred education', 'Creative & activity-based learning', 'Arts, crafts & hands-on activities', 'Confidence & independence'],
    modes: ['In-clinic'],
    bio: 'Neethu has over 14 years of experience in special education, supporting children with diverse learning needs through individualised, child-centred teaching. She builds on each child’s strengths, using creative, hands-on activities to grow their confidence and independence, and guides families along the way.',
    photo: '/assets/team/neethu.jpg',
  },
  {
    id: 'sahal-thafheem',
    name: 'Dr Sahal Thafheem',
    role: 'Physician',
    qual: 'MBBS',
    domains: ['mental'],
    focus: [],
    modes: ['In-clinic'],
    photo: '/assets/team/sahal-thafheem.jpg',
  },
  {
    id: 'noufa',
    name: 'Dr Noufa Abdul Kayyoom P.T',
    role: 'Physician',
    qual: 'MBBS',
    domains: ['mental'],
    focus: [],
    modes: ['In-clinic'],
    photo: '/assets/team/noufa.jpg',
  },
];
