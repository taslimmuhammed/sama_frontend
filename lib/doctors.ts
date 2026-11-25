/* =========================================================================
   Sema Better Life — Specialist directory
   -------------------------------------------------------------------------
   PLACEHOLDER DATA: replace these names, credentials and bios with the
   clinic's real team before going live.

   Fields
   - id       unique, lowercase, no spaces (used for booking links)
   - name     display name
   - role     job title shown on the card
   - qual     qualifications line
   - exp      years of experience (number)
   - domains  one or more of: mental | child | corporate | parenting | academy
              (the FIRST one is the primary domain and sets the card colour)
   - focus    areas of focus (first 3 appear on the card, all in the profile)
   - langs    languages spoken
   - modes    any of: "In-clinic", "Online", "Phone"
   - bio      short paragraph for the profile pop-up
   - photo    optional, e.g. "/assets/team/anjali-menon.jpg" (put the file in
              public/assets/team; square works best). Without a photo, the
              card shows the person's initials.
   ========================================================================= */

import type { DomainKey } from './domains';

export type Doctor = {
  id: string;
  name: string;
  role: string;
  qual: string;
  exp: number;
  domains: [DomainKey, ...DomainKey[]];
  focus: string[];
  langs: string[];
  modes: Array<'In-clinic' | 'Online' | 'Phone'>;
  bio: string;
  photo?: string;
};

export const DOCTORS: Doctor[] = [
  {
    id: 'anjali-menon',
    name: 'Dr. Anjali Menon',
    role: 'Senior Clinical Psychologist',
    qual: 'PhD, M.Phil Clinical Psychology',
    exp: 14,
    domains: ['mental'],
    focus: ['Anxiety', 'Depression', 'Trauma', 'CBT', 'Sleep difficulties'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Anjali helps adults work through anxiety, low mood and the aftermath of difficult experiences. Her sessions blend cognitive behavioural therapy with warmth and practical tools you can use from the very first week.'
  },
  {
    id: 'arjun-nair',
    name: 'Arjun Nair',
    role: 'Counselling Psychologist',
    qual: 'M.Sc Counselling Psychology',
    exp: 9,
    domains: ['mental', 'corporate'],
    focus: ['Stress', 'Self-esteem', 'Anger management', 'Young adults', "Men's mental health"],
    langs: ['English', 'Malayalam', 'Hindi'],
    modes: ['In-clinic', 'Online', 'Phone'],
    bio: 'Arjun works with young adults and working professionals facing stress, self-doubt and big life transitions. He is known for a calm, down-to-earth style that makes the first conversation feel easy.'
  },
  {
    id: 'fathima-rahman',
    name: 'Fathima Rahman',
    role: 'Child & Adolescent Psychologist',
    qual: 'M.Phil Clinical Psychology',
    exp: 10,
    domains: ['child', 'mental'],
    focus: ['Emotional regulation', 'ADHD support', 'School refusal', 'Teen anxiety', 'Play therapy'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Fathima supports children and teenagers with big feelings, attention difficulties and worries about school. She partners closely with parents so progress continues at home.'
  },
  {
    id: 'rahul-varghese',
    name: 'Dr. Rahul Varghese',
    role: 'Couples & Family Therapist',
    qual: 'PhD Psychology, Family Therapy',
    exp: 16,
    domains: ['mental', 'parenting'],
    focus: ['Couples therapy', 'Pre-marital counselling', 'Family conflict', 'Communication', 'Life transitions'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Rahul helps couples and families listen to each other again. He creates a neutral, respectful space to untangle conflict, rebuild trust and navigate change together.'
  },
  {
    id: 'sneha-pillai',
    name: 'Sneha Pillai',
    role: 'Special Educator',
    qual: 'B.Ed Special Education, M.Sc Psychology',
    exp: 8,
    domains: ['child'],
    focus: ['Learning disabilities', 'Remedial teaching', 'Dyslexia', 'Individual education plans'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic'],
    bio: 'Sneha designs individual learning plans for children who learn differently. Her patient, structured approach builds reading, writing and maths skills, and confidence along the way.'
  },
  {
    id: 'meera-krishnan',
    name: 'Meera Krishnan',
    role: 'Developmental Therapist',
    qual: 'M.Sc Child Development',
    exp: 11,
    domains: ['child', 'parenting'],
    focus: ['Early intervention', 'Autism support', 'Developmental delays', 'Play-based therapy'],
    langs: ['English', 'Malayalam', 'Tamil'],
    modes: ['In-clinic', 'Online'],
    bio: 'Meera works with young children and their families on early developmental milestones. She uses play-based, family-centred interventions that fit naturally into everyday routines.'
  },
  {
    id: 'nikhil-thomas',
    name: 'Nikhil Thomas',
    role: 'Behavioural Therapist',
    qual: 'M.Sc Applied Psychology',
    exp: 7,
    domains: ['child'],
    focus: ['Behaviour plans', 'Social skills', 'Autism support', 'Routines & transitions'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic'],
    bio: 'Nikhil helps children build positive behaviours and social skills using clear, consistent and kind strategies, and coaches parents to use them at home.'
  },
  {
    id: 'lakshmi-iyer',
    name: 'Dr. Lakshmi Iyer',
    role: 'Organisational Psychologist',
    qual: 'PhD Organisational Psychology',
    exp: 15,
    domains: ['corporate', 'academy'],
    focus: ['Workplace mental health', 'Leadership wellbeing', 'Burnout prevention', 'Wellbeing strategy'],
    langs: ['English', 'Hindi', 'Tamil'],
    modes: ['In-clinic', 'Online'],
    bio: 'Lakshmi partners with organisations to design workplace mental health programmes that people actually use. She also coaches leaders on sustainable performance and wellbeing.'
  },
  {
    id: 'aditya-kurian',
    name: 'Aditya Kurian',
    role: 'Wellness & Resilience Trainer',
    qual: 'M.A Psychology, Certified Mindfulness Facilitator',
    exp: 8,
    domains: ['corporate'],
    focus: ['Stress management', 'Resilience training', 'Mindfulness', 'Team workshops'],
    langs: ['English', 'Malayalam', 'Hindi'],
    modes: ['In-clinic', 'Online'],
    bio: 'Aditya runs energetic, practical workshops on stress, focus and resilience for teams of every size, always leaving people with tools they can use the same day.'
  },
  {
    id: 'shabna-ashraf',
    name: 'Dr. Shabna Ashraf',
    role: 'Parenting Consultant',
    qual: 'PhD Educational Psychology',
    exp: 12,
    domains: ['parenting', 'child'],
    focus: ['Positive parenting', 'Screen time', 'Sibling issues', 'Early years', 'Discipline without fear'],
    langs: ['English', 'Malayalam', 'Arabic'],
    modes: ['In-clinic', 'Online', 'Phone'],
    bio: 'Shabna guides parents through the everyday and the difficult moments of raising children, with research-backed strategies and plenty of reassurance.'
  },
  {
    id: 'joseph-mathew',
    name: 'Joseph Mathew',
    role: 'Career Counsellor',
    qual: 'M.Sc Psychology, Career Development Facilitator',
    exp: 10,
    domains: ['parenting'],
    focus: ['Career guidance', 'Aptitude assessment', 'Subject & stream choice', 'College planning'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Joseph helps students and their families make confident education and career decisions by matching interests, strengths and real-world opportunities.'
  },
  {
    id: 'divya-suresh',
    name: 'Divya Suresh',
    role: 'Adolescent Counsellor',
    qual: 'M.Sc Counselling Psychology',
    exp: 6,
    domains: ['mental', 'parenting'],
    focus: ['Teen anxiety', 'Exam stress', 'Peer pressure', 'Self-image'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Divya connects easily with teenagers and gives them a space to talk honestly about pressure, friendships and identity, while keeping parents meaningfully involved.'
  },
  {
    id: 'priya-raghavan',
    name: 'Dr. Priya Raghavan',
    role: 'Academy Director & Counselling Trainer',
    qual: 'PhD Psychology',
    exp: 18,
    domains: ['academy', 'mental'],
    focus: ['Counselling skills training', 'Clinical supervision', 'Curriculum design', 'Ethics in practice'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Priya leads the Better Life Academy. She brings years of real-world counselling practice into every course she designs and mentors new counsellors as they grow.'
  },
  {
    id: 'hari-shankar',
    name: 'Hari Shankar',
    role: 'Learning Support Specialist',
    qual: 'M.Ed, Diploma in Specific Learning Disabilities',
    exp: 9,
    domains: ['child', 'parenting'],
    focus: ['Reading & writing support', 'Maths difficulties', 'Study skills', 'Attention & focus'],
    langs: ['English', 'Malayalam', 'Hindi'],
    modes: ['In-clinic', 'Online'],
    bio: 'Hari leads one-to-one learning support at the Learning Support Hub, helping children close gaps, build study habits and rediscover the joy of learning.'
  },
  {
    id: 'ayesha-basheer',
    name: 'Ayesha Basheer',
    role: 'Psychotherapist',
    qual: 'M.Sc Clinical Psychology',
    exp: 7,
    domains: ['mental'],
    focus: ['Mindfulness', 'Grief & loss', "Women's wellbeing", 'Self-compassion'],
    langs: ['English', 'Malayalam', 'Arabic'],
    modes: ['Online', 'Phone'],
    bio: 'Ayesha offers a gentle, mindful space for people moving through grief, change and self-criticism, helping them reconnect with their own strength.'
  },
  {
    id: 'vivek-chandran',
    name: 'Vivek Chandran',
    role: 'Teacher Development Trainer',
    qual: 'M.Ed, M.A Psychology',
    exp: 13,
    domains: ['parenting', 'academy'],
    focus: ['Teacher training', 'Classroom wellbeing', 'Inclusive education', 'Student mentoring'],
    langs: ['English', 'Malayalam'],
    modes: ['In-clinic', 'Online'],
    bio: 'Vivek works with schools to help teachers create calm, inclusive classrooms, and to support students who need a little extra understanding.'
  }
];
