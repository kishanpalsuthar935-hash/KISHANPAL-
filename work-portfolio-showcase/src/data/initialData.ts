import { WorkItem, UserProfile } from '../types/portfolio';

export const defaultUserProfile: UserProfile = {
  name: 'Kishanpal Woodwork & Interiors',
  profession: 'Master Carpenter & Interior Furniture Specialist',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'kishanpalsuthar935@gmail.com',
  address: 'Shop No. 12, Main Craft Market, India',
  about: 'Over 12 years of experience crafting custom wooden furniture, luxury modular kitchens, interior renovations, and bespoke handcrafted wooden art. We turn your home ideas into solid, beautiful reality.',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
  bannerUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600',
  experienceYears: '12+',
  rating: 4.9,
  totalProjectsCompleted: 240,
};

export const initialProjects: WorkItem[] = [
  {
    id: 'demo-1',
    title: 'Custom Teak Wood King Size Bed with Storage',
    category: 'Furniture',
    description: 'Handcrafted solid teakwood king bed frame featuring hidden hydraulic lift-up storage, natural gloss polish finish, and upholstered cushion headboard.',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1540518614846-7ede433c5172?auto=format&fit=crop&q=80&w=1000'
    ],
    date: '2026-06-15',
    clientName: 'Sharma Residence',
    location: 'Green Park, City',
    price: '₹68,000',
    featured: true,
    tags: ['Teakwood', 'King Bed', 'Storage Bed', 'Custom Design'],
    createdAt: Date.now() - 100000,
  },
  {
    id: 'demo-2',
    title: 'Modern Acrylic Modular Kitchen Design',
    category: 'Modular Kitchen',
    description: 'Complete acrylic finish dual-tone modular kitchen with soft-close tandem drawers, quartz stone countertop, pull-out pantry unit, and LED accent strip lighting.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&q=80&w=1000'
    ],
    date: '2026-05-20',
    clientName: 'Verma Villa',
    location: 'Sector 42',
    price: '₹1,85,000',
    featured: true,
    tags: ['Modular Kitchen', 'Acrylic', 'Quartz Top', 'Interior'],
    createdAt: Date.now() - 200000,
  },
  {
    id: 'demo-3',
    title: 'Living Room TV Unit & Fluted Wall Panel Renovation',
    category: 'Interior',
    description: 'Full living room wall makeover with charcoal fluted louvers, floating marble-top console, hidden warm LED backlighting, and display shelves.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1000'
    ],
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    date: '2026-04-10',
    clientName: 'Kapoor Apartment',
    location: 'Royal Heights',
    price: '₹54,000',
    featured: true,
    tags: ['Wall Paneling', 'TV Unit', 'Before/After', 'Renovation'],
    createdAt: Date.now() - 300000,
  },
  {
    id: 'demo-4',
    title: '6-Seater Solid Wood Dining Table Set',
    category: 'Furniture',
    description: 'Rustic live-edge dining table built from seasoned Sheesham wood paired with 6 ergonomically cushioned dining chairs.',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000'
    ],
    date: '2026-03-28',
    clientName: 'Gupta House',
    location: 'Civil Lines',
    price: '₹42,000',
    featured: false,
    tags: ['Dining Table', 'Sheesham Wood', 'Handcrafted'],
    createdAt: Date.now() - 400000,
  },
  {
    id: 'demo-5',
    title: 'Floor-to-Ceiling Sliding Wardrobe with Mirror',
    category: 'Woodwork',
    description: '8-foot high custom sliding door wardrobe with soft-closing tracks, full body mirror, vanity section, and sensor lights inside.',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000'
    ],
    date: '2026-02-14',
    clientName: 'Mehta Residency',
    location: 'Subhash Nagar',
    price: '₹75,000',
    featured: false,
    tags: ['Wardrobe', 'Sliding Door', 'Bedrooms'],
    createdAt: Date.now() - 500000,
  },
  {
    id: 'demo-6',
    title: 'Bespoke Executive Office Desk & Storage Console',
    category: 'Custom Design',
    description: 'Ergonomic L-shaped office workstation crafted with premium walnut veneer, wire management trunking, and lockable file drawers.',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000'
    ],
    date: '2026-01-22',
    clientName: 'Apex Tech Solutions',
    location: 'IT Park, Phase 2',
    price: '₹38,000',
    featured: false,
    tags: ['Office Desk', 'Executive', 'Custom Workstation'],
    createdAt: Date.now() - 600000,
  }
];
