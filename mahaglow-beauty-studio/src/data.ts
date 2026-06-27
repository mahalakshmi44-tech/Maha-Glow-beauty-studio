/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, TeamMember, Review, ConsultationQuestion } from './types';

import logoImg from './assets/images/mahaglow_logo_1782484788962.jpg';
import teamImg from './assets/images/mahaglow_team_1782484804135.jpg';
import salonImg from './assets/images/mahaglow_salon_1782484818288.jpg';

// Asset paths
export const IMAGES = {
  logo: logoImg,
  team: teamImg,
  salon: salonImg,
};

export const SERVICES: Service[] = [
  // Hair Category
  {
    id: 'h1',
    name: 'Precision Cut & Sculpt',
    category: 'hair',
    price: 95,
    durationMin: 60,
    description: 'A bespoke cutting experience customized to your facial structure, hair texture, and lifestyle. Includes our signature botanical wash and blowout.',
    benefits: ['Bespoke face-framing silhouette', 'Deep conditioning scalp massage', 'Long-lasting signature blowout style']
  },
  {
    id: 'h2',
    name: 'Maha Signature Balayage',
    category: 'hair',
    price: 240,
    durationMin: 180,
    description: 'Hand-painted, sun-kissed dimension tailored to your hair movement. Includes customized glaze/toner and a bond-building structural treatment.',
    benefits: ['Seamless, low-maintenance grow-out', 'Added visual depth and volume', 'Olaplex structural fortification']
  },
  {
    id: 'h3',
    name: 'Luxury Hydration silk press',
    category: 'hair',
    price: 120,
    durationMin: 90,
    description: 'Deep steaming treatment followed by premium heat protection and silk-press. Leaves textured hair incredibly soft, bouncy, and high-shine.',
    benefits: ['Intense molecular steam hydration', 'Zero-weight silk heat shield', 'Mirror-like light reflection']
  },

  // Skincare Category
  {
    id: 's1',
    name: 'MahaGlow Signature Facial',
    category: 'skincare',
    price: 150,
    durationMin: 75,
    description: 'Our award-winning treatment. Blends lymphatic drainage, double-peeling enzymes, microcurrent lifting, and a chilled rose-quartz mask.',
    benefits: ['Sculpted cheekbones and jawline', 'Immediate radiant oxygen glow', 'Refined pore texture and hydration']
  },
  {
    id: 's2',
    name: 'Ultimate HydraFacial MD',
    category: 'skincare',
    price: 195,
    durationMin: 60,
    description: 'A multi-step medical-grade vacuum treatment that deeply cleanses, exfoliates, extracts, and infuses skin with hyaluronic acid, peptides, and antioxidants.',
    benefits: ['Painless vortex extractions', 'Plumps fine lines instantly', 'Intense botanical nutrient saturation']
  },
  {
    id: 's3',
    name: 'Platinum Dermaplaning',
    category: 'skincare',
    price: 110,
    durationMin: 45,
    description: 'Gentle physical exfoliation that sweeps away dead skin cells and fine vellus hair (peach fuzz) for an ultra-smooth finish.',
    benefits: ['Flawless cosmetic application', 'Enhanced skincare product absorption', 'Instant brightening effect']
  },

  // Nails Category
  {
    id: 'n1',
    name: 'Signature Gel Manicure',
    category: 'nails',
    price: 65,
    durationMin: 50,
    description: 'Nail shaping, careful cuticle care, hydrating massage, and premium long-lasting gel polish cured under a gentle LED light.',
    benefits: ['Up to 3+ weeks chip-free wear', 'Nourishing botanical hand cream', 'Precision cuticle curation']
  },
  {
    id: 'n2',
    name: 'Rose Gold Luxury Pedicure',
    category: 'nails',
    price: 85,
    durationMin: 60,
    description: 'An immersive wellness pedicure. Includes a dead sea salt soak, rose petal scrub, heated booties, clay mask, and intensive callus smoothing.',
    benefits: ['Deep muscle relaxation', 'Polished, ultra-soft heels', 'Signature rose aromatherapy oils']
  },

  // Makeup Category
  {
    id: 'm1',
    name: 'Red-Carpet Soft Glam',
    category: 'makeup',
    price: 110,
    durationMin: 60,
    description: 'Flawless complexion matching, soft smokey eye, elegant mink-feel lashes, and the ultimate signature MahaGlow highlight setting.',
    benefits: ['Camera-ready photo-friendly makeup', '16-hour sweatproof locking mist', 'Customized individual lashes']
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Emma',
    role: 'Artistic Hair Director',
    bio: 'With 12+ years of styling in London and Paris, Emma specializes in precision cuts, modern balayage, and restorative hair wellness.',
    specialties: ['Bespoke Haircuts', 'Balayage Curation', 'Textured Hair Hydration'],
    avatar: 'emma',
    rating: 4.9
  },
  {
    id: 't2',
    name: 'Sophia',
    role: 'Lead Medical Aesthetician',
    bio: 'Sophia blends advanced dermatological science with holistic spa treatments to repair the skin barrier and restore healthy glow.',
    specialties: ['HydraFacial MD', 'Collagen Restoration', 'Chemical Peels'],
    avatar: 'sophia',
    rating: 5.0
  },
  {
    id: 't3',
    name: 'Solivia',
    role: 'Nail Artist & Educator',
    bio: 'Solivia translates runway trends into wearable nail art. She is dedicated to structural nail health and elegant gel extensions.',
    specialties: ['Russian Manicure', 'Aesthetic Nail Art', 'Paraffin Therpay'],
    avatar: 'solivia',
    rating: 4.8
  },
  {
    id: 't4',
    name: 'Mia',
    role: 'Principal Makeup Artist',
    bio: 'Mia excels in creating fresh-faced, glow-from-within makeup for weddings, editorials, and high-profile public appearances.',
    specialties: ['Soft Glam', 'Bridal Design', 'Airbrush Complexion'],
    avatar: 'mia',
    rating: 4.9
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Seraphina Vance',
    rating: 5,
    date: 'June 20, 2026',
    text: 'MahaGlow is an absolute sanctuary! Sophia completely transformed my skin with the HydraFacial. It literally glowed for two weeks straight. The attention to detail is stunning.',
    serviceReceived: 'Ultimate HydraFacial MD'
  },
  {
    id: 'r2',
    author: 'Isabella Sterling',
    rating: 5,
    date: 'June 18, 2026',
    text: 'Emma did a balayage that blends perfectly and looks so natural. The salon itself is breathtaking with its pink velvet chairs and marble flooring. A true luxury experience.',
    serviceReceived: 'Maha Signature Balayage'
  },
  {
    id: 'r3',
    author: 'Clara Dupont',
    rating: 5,
    date: 'June 15, 2026',
    text: 'I booked the Rose Gold Pedicure and was treated like royalty. Solivia is incredibly detailed, and the heated booties were pure heaven. Will definitely return monthly.',
    serviceReceived: 'Rose Gold Luxury Pedicure'
  }
];

export const CONSULTATION_QUIZ: ConsultationQuestion[] = [
  {
    id: 1,
    question: 'What is your primary hair or skincare objective today?',
    options: [
      { text: 'Intensifying hydration & skin radiance', value: 'skincare', description: 'Address dryness, dullness, or fine lines.' },
      { text: 'A premium cut or transformative hair color', value: 'hair', description: 'Create depth, frame face, or add fresh glow.' },
      { text: 'Impeccable manicure or nail care', value: 'nails', description: 'Chic shaping and premium long-lasting gel.' },
      { text: 'Red-carpet styling or special event makeup', value: 'makeup', description: 'Flawless glow, individual lashes, long wear.' }
    ]
  },
  {
    id: 2,
    question: 'How would you describe your current skin or hair type?',
    options: [
      { text: 'Dry, dehydrated, or lacking bounce', value: 'dry', description: 'Needs water retention and deep nourishment.' },
      { text: 'Combination to oily, or prone to congestion', value: 'oily', description: 'Requires gentle extractions and pore refinement.' },
      { text: 'Sensitive, redness-prone, or easily irritated', value: 'sensitive', description: 'Needs soothing rose botanicals and gentle touch.' },
      { text: 'Normal, balanced, but seeking an elevated glow', value: 'normal', description: 'Maintenance, lifting, and deep radiance.' }
    ]
  },
  {
    id: 3,
    question: 'Which sensory experience appeals most to your ideal self-care day?',
    options: [
      { text: 'Calm serenity with soothing lavender & rose petals', value: 'spa', description: 'Soft lighting, warm wraps, quiet relaxation.' },
      { text: 'Revitalizing energy with premium serums & high-tech tools', value: 'clinical', description: 'Microcurrents, dermaplaning, medical-grade results.' },
      { text: 'Express elegance—flawless, polished, and efficient', value: 'express', description: 'Quick, high-impact styles and flawless finishing.' }
    ]
  }
];
