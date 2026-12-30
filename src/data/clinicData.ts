export interface DentalService {
  id: string;
  slug: string;
  name: string;
  shortTag: string;
  category: 'Preventive & Family' | 'Restorative & Painless RCT' | 'Cosmetic & Crowns';
  featuredFromReviews?: boolean;
  duration: string;
  summary: string;
  whenNeeded: string[];
  whatToExpect: string;
  recommendedDoctor: string;
}

export interface DoctorProfile {
  id: string;
  slug: string;
  name: string;
  title: string;
  image: string;
  role: string;
  specialtyBadge: string;
  highlightNote: string;
  isFemaleDentist?: boolean;
  bio: string;
  bestFor: string[];
  approachPoints: string[];
}

export interface PatientReviewTheme {
  id: string;
  author: string;
  tag: string;
  rating: number;
  doctorMentioned: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'Hashmi Dental Clinic',
  chapter: 'Nazimabad Chapter',
  fullName: 'Hashmi Dental Clinic - Nazimabad Chapter',
  tagline: 'Gentle, Painless Dental Care for Families in Nazimabad',
  address: 'Plot 1K 4, Near Al Hasan Chowk, Block 1 Nazimabad, Karachi, 74600',
  shortAddress: 'Block 1 Nazimabad, Near Al Hasan Chowk, Karachi',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Plot+1K+4+Al+Hasan+Chowk+Block+1+Nazimabad+Karachi+74600',
  phoneDisplay: '0310 0109763',
  phoneHref: 'tel:+923100109763',
  whatsappHref: 'https://wa.me/923100109763',
  rating: '4.9',
  reviewCount: 22,
  timings: {
    weekdays: 'Monday – Saturday: 11:00 AM – 11:00 PM',
    sunday: 'Sunday: Closed',
    openHoursShort: 'Mon–Sat · 11:00 AM – 11:00 PM',
  },
  bookingPolicy:
    'Appointments are recommended. Walk-in patients are welcome, though scheduled patients are prioritized and walk-ins may experience waiting time.',
  paypakOffer: {
    headline: 'Flat 25% Off with PayPak',
    details:
      'PayPak cardholders enjoy a flat 25% discount on their entire bill (except deals) when paying in-store.',
    shortLabel: '25% Off on PayPak Cards (In-Store)',
  },
};

export const CLINIC_HIGHLIGHTS = [
  {
    title: 'Painless & Gentle Care',
    description:
      'Calm, patient-first techniques designed especially to put nervous and first-time visitors at ease.',
  },
  {
    title: 'Female Dentist Available',
    description:
      'Consult comfortably with Dr. Hiraz — kind, soft-spoken, and trusted by female and family patients.',
  },
  {
    title: 'Clean & Hygienic Clinic',
    description:
      'Strict sterilization protocols, sanitized instruments, and a tidy, welcoming treatment space.',
  },
  {
    title: 'Reasonable, Fair Pricing',
    description:
      'Transparent treatment guidance with affordable charges — plus Flat 25% Off for PayPak cardholders.',
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'checkup',
    slug: 'dental-checkups',
    name: 'Dental Checkups & Consultations',
    shortTag: 'Patient Favorite',
    category: 'Preventive & Family',
    featuredFromReviews: true,
    duration: '20 – 30 mins',
    summary:
      'Thorough oral examinations where your dentist listens to your concerns, checks teeth and gums carefully, and explains every finding clearly without rushing.',
    whenNeeded: [
      'Routine 6-month checkup to catch cavities early',
      'First-time visit or general tooth/gum discomfort',
      'Second opinion or clear treatment cost estimate',
    ],
    whatToExpect:
      'A calm visual exam, gentle assessment of sensitive areas, and an honest, easy-to-understand plan before any treatment begins.',
    recommendedDoctor: 'Dr. Hamza or Dr. Hiraz',
  },
  {
    id: 'rct',
    slug: 'painless-root-canal',
    name: 'Painless Root Canal Treatment (RCT)',
    shortTag: 'Most Praised in Reviews',
    category: 'Restorative & Painless RCT',
    featuredFromReviews: true,
    duration: '45 – 60 mins',
    summary:
      'Save an infected or deeply aching tooth without fear. Our gentle numbing protocol and step-by-step communication ensure a comfortable, pain-free procedure.',
    whenNeeded: [
      'Severe or throbbing toothache, especially at night',
      'Lingering sensitivity to hot or cold drinks',
      'Swelling or tenderness around a specific tooth',
    ],
    whatToExpect:
      'Effective local numbing so you feel zero sharp pain, careful cleaning of the tooth canal, and clear guidance at every step.',
    recommendedDoctor: 'Dr. Uzair',
  },
  {
    id: 'fillings',
    slug: 'dental-fillings',
    name: 'Dental Fillings',
    shortTag: 'Tooth-Colored Options',
    category: 'Restorative & Painless RCT',
    featuredFromReviews: true,
    duration: '30 – 45 mins',
    summary:
      'Restore decayed or chipped teeth with natural-looking, durable fillings that blend seamlessly with your smile and stop cavities from spreading.',
    whenNeeded: [
      'Visible dark spots, small holes, or food trapping',
      'Mild sensitivity to sweets or cold water',
      'Replacing an old, worn, or loose filling',
    ],
    whatToExpect:
      'Gentle removal of decay under comfort care, followed by smooth layered filling and bite polishing so chewing feels natural.',
    recommendedDoctor: 'Dr. Hamza or Dr. Uzair',
  },
  {
    id: 'family-care',
    slug: 'family-dental-care',
    name: 'Family Dental Care',
    shortTag: 'Kids, Adults & Seniors',
    category: 'Preventive & Family',
    featuredFromReviews: true,
    duration: '25 – 40 mins',
    summary:
      'Warm, dependable dental care tailored for parents, children, and elderly family members under one roof in Block 1 Nazimabad.',
    whenNeeded: [
      'Coordinated checkups for parents and children',
      'Gentle first dental visits for kids or anxious elders',
      'Dedicated female dentist preference for family comfort',
    ],
    whatToExpect:
      'Unrushed, respectful care in a clean neighborhood clinic where your family feels known and comfortable.',
    recommendedDoctor: 'Dr. Hiraz (Female Dentist) or Dr. Hamza',
  },
  {
    id: 'scaling',
    slug: 'scaling-and-polishing',
    name: 'Scaling & Polishing',
    shortTag: 'Gum Health & Fresh Breath',
    category: 'Preventive & Family',
    duration: '30 – 40 mins',
    summary:
      'Gentle ultrasonic cleaning to remove stubborn plaque, tartar buildup, and surface stains while keeping gums healthy and breath fresh.',
    whenNeeded: [
      'Bleeding gums while brushing or flossing',
      'Yellowish tartar buildup near the gumline',
      'Tea, coffee, or paan/smoking surface stains',
    ],
    whatToExpect:
      'Comfortable vibration-based tartar removal followed by smooth polishing to leave teeth feeling clean and bright.',
    recommendedDoctor: 'Dr. Hiraz or Dr. Hamza',
  },
  {
    id: 'whitening',
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortTag: 'Smile Brightening',
    category: 'Cosmetic & Crowns',
    duration: '45 – 60 mins',
    summary:
      'Safe, dentist-supervised brightening treatments designed to lift deep discoloration evenly while protecting your enamel from sensitivity.',
    whenNeeded: [
      'Dull or yellowed teeth before weddings or events',
      'Deep stains that regular brushing cannot lift',
      'Desire for a visibly fresher, confident smile',
    ],
    whatToExpect:
      'Protective gum barrier application, controlled whitening gel session, and post-care tips to maintain brightness.',
    recommendedDoctor: 'Dr. Hiraz or Dr. Hamza',
  },
  {
    id: 'crowns',
    slug: 'dental-crowns',
    name: 'Dental Crowns & Bridges',
    shortTag: 'Long-Term Protection',
    category: 'Cosmetic & Crowns',
    duration: '2 Visits',
    summary:
      'Custom-fitted protective caps to strengthen root-canal-treated or fractured teeth and restore natural chewing strength and appearance.',
    whenNeeded: [
      'Protecting a tooth after Root Canal Treatment (RCT)',
      'Cracked, heavily filled, or weakened molars',
      'Replacing a missing tooth with a fixed bridge',
    ],
    whatToExpect:
      'Precise tooth shaping, accurate impressions for a natural shade match, and comfortable cementation.',
    recommendedDoctor: 'Dr. Uzair',
  },
  {
    id: 'extractions',
    slug: 'tooth-extractions',
    name: 'Gentle Tooth Extractions',
    shortTag: 'Comfort-First Care',
    category: 'Restorative & Painless RCT',
    duration: '25 – 45 mins',
    summary:
      'When a severely damaged or wisdom tooth cannot be saved, we perform calm, well-numbed extractions with clear aftercare instructions.',
    whenNeeded: [
      'Severely broken or non-restorable teeth',
      'Painful or crowded wisdom teeth',
      'Baby teeth not falling out naturally in children',
    ],
    whatToExpect:
      'Complete local anesthesia, minimal pressure technique, and easy-to-follow recovery guidance.',
    recommendedDoctor: 'Dr. Uzair or Dr. Hamza',
  },
];

export const DOCTORS_TEAM: DoctorProfile[] = [
  {
    id: 'dr-uzair',
    slug: 'dr-uzair',
    name: 'Dr. Uzair Ahmed',
    title: 'Leading Dentist',
    image: '/images/doctors/dr-uzair-poster.jpg',
    role: 'Leading Dentist · Root Canal & Restorative Care',
    specialtyBadge: 'Known for Painless Root Canals',
    highlightNote: 'Gentle approach & crystal-clear explanations',
    bio: 'Patients specifically recommend Dr. Uzair Ahmed for turning dreaded root canal treatments into calm, painless experiences. His gentle hand and habit of explaining procedures step by step help patients relax from the first minute.',
    bestFor: ['Painless Root Canals (RCT)', 'Toothache Relief', 'Crowns & Restorations'],
    approachPoints: [
      'Careful pain-free anesthesia technique before starting',
      'Explains each stage of your root canal as he works',
      'Focused on saving natural teeth comfortably',
    ],
  },
  {
    id: 'dr-hiraz',
    slug: 'dr-hiraz',
    name: 'Dr. Hiraz Owais',
    title: 'General Dentist',
    image: '/images/doctors/dr-hiraz-poster.jpg',
    role: 'General Dentist · Female & Family Dentistry',
    specialtyBadge: 'Female Dentist Available',
    highlightNote: 'Kind, soft-spoken & trusted by families',
    isFemaleDentist: true,
    bio: 'Dr. Hiraz Owais provides a warm, welcoming space for female patients, mothers, and families seeking a kind, soft-spoken female dentist in Nazimabad. Her gentle manner makes routine checkups and family visits completely stress-free.',
    bestFor: ['Female Patients', 'Family & Kids Care', 'Scaling & Checkups'],
    approachPoints: [
      'Soft-spoken, respectful communication for complete comfort',
      'Ideal choice for female patients preferring a lady dentist',
      'Preventive focus to keep the whole family smiling',
    ],
  },
  {
    id: 'dr-hamza',
    slug: 'dr-hamza',
    name: 'Dr. Hamza Waheed',
    title: 'General Dentist',
    image: '/images/doctors/dr-hamza-poster.jpg',
    role: 'General Dentist · Patient Comfort Lead',
    specialtyBadge: 'Great with First-Time & Nervous Patients',
    highlightNote: 'Understanding, patient & reassuring',
    bio: 'Dr. Hamza Waheed is widely appreciated by patients visiting a dentist for the very first time or dealing with dental anxiety. He takes time to listen without judgment, explains every step clearly, and ensures you feel in control throughout your visit.',
    bestFor: ['First-Time Visits', 'Nervous Patients', 'Checkups & Fillings'],
    approachPoints: [
      'Never rushes consultations — answers every question patiently',
      'Breaks down treatment options and fair pricing upfront',
      'Calm pacing tailored for anxious adults and young patients',
    ],
  },
];

export const PATIENT_REVIEWS: PatientReviewTheme[] = [
  {
    id: 'rev-1',
    author: 'Verified Google Patient',
    tag: 'Painless Root Canal',
    rating: 5,
    doctorMentioned: 'Dr. Uzair',
    quote:
      'I was terrified of getting a root canal, but Dr. Uzair explained everything clearly beforehand and made the whole procedure completely painless. Clean clinic and very reasonable charges.',
  },
  {
    id: 'rev-2',
    author: 'Verified Family Patient',
    tag: 'Female Dentist & Family Care',
    rating: 5,
    doctorMentioned: 'Dr. Hiraz',
    quote:
      'Having Dr. Hiraz as a female dentist is a huge relief for our family. She is so kind and soft-spoken, and the clinic environment is spotless. Easily our trusted dental spot in Nazimabad.',
  },
  {
    id: 'rev-3',
    author: 'Verified First-Time Visitor',
    tag: 'First-Time & Nervous Care',
    rating: 5,
    doctorMentioned: 'Dr. Hamza',
    quote:
      'Dr. Hamza is super understanding and gentle with nervous patients. No unnecessary procedures, fair pricing, and very welcoming doctors. Booking an appointment beforehand saved us any wait.',
  },
];

export const PATIENT_FAQS: FaqItem[] = [
  {
    question: 'Do I need to book an appointment before visiting?',
    answer:
      'Appointments are strongly recommended. While walk-in patients are seen, scheduled patients are prioritized, so walk-ins sometimes experience waiting time — especially during evening hours.',
  },
  {
    question: 'Is a female dentist available at Hashmi Dental Clinic?',
    answer:
      'Yes! Dr. Hiraz is available at our Nazimabad clinic. She is known for being kind, gentle, and soft-spoken, making her a preferred choice for female patients and families. You can request Dr. Hiraz directly on the booking form.',
  },
  {
    question: 'Is Root Canal Treatment (RCT) really painless here?',
    answer:
      'Patient comfort is our top priority. Dr. Uzair and our team use effective local anesthesia and gentle techniques, and explain every step before proceeding — patients frequently highlight how comfortable and painless their root canal was.',
  },
  {
    question: 'What are your clinic timings and off days?',
    answer:
      'We are open Monday to Saturday from 11:00 AM to 11:00 PM (including convenient evening hours after work or university). We are closed on Sundays.',
  },
  {
    question: 'How does the PayPak 25% discount work?',
    answer:
      'PayPak debit/credit cardholders receive a Flat 25% Off on their entire dental bill (except promotional deals) when paying in-store at the clinic.',
  },
  {
    question: 'Where exactly is the clinic located in Nazimabad?',
    answer:
      'We are located at Plot 1K 4, Near Al Hasan Chowk, Block 1 Nazimabad, Karachi (74600). Call or WhatsApp us at 0310 0109763 if you need quick landmark directions.',
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  { group: 'Midday (11:00 AM – 2:00 PM)', slots: ['11:30 AM', '12:30 PM', '01:30 PM'] },
  { group: 'Afternoon (2:00 PM – 6:00 PM)', slots: ['02:30 PM', '03:30 PM', '04:30 PM', '05:30 PM'] },
  {
    group: 'Evening (6:00 PM – 11:00 PM)',
    slots: ['06:30 PM', '07:30 PM', '08:30 PM', '09:30 PM', '10:15 PM'],
  },
];
