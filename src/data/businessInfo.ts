export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  iconName: string;
  benefits: string[];
  priceRange: string;
  imageUrl: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  availability: string;
  plusCode: string;
  offers: {
    referral: string;
    returning: string;
  };
}

export const businessInfo: BusinessInfo = {
  name: 'HOME DEEP CLEANERS',
  tagline: 'Precision Cleaning for Modern Living',
  description: 'HOME DEEP CLEANERS is the premier choice for specialized cleaning solutions in Pakistan. We combine state-of-the-art equipment with professional expertise to deliver a pristine environment for your home and office.',
  address: 'House number 51 Street No 14, Cavalry Ground, Lahore, 54000, Pakistan',
  phone: '+92 326 6110970',
  email: 'info@lahoredeepcleaners.com',
  availability: 'Open 24 hours',
  plusCode: 'G928+6G Lahore, Pakistan',
  offers: {
    referral: 'PKR 2,500 bonus for every successful referral that books a deep clean.',
    returning: '10% off your next full-service deep cleaning session.',
  }
};

export interface Location {
  id: string;
  name: string;
  region: string;
  description: string;
  keyAreas: string[];
}

export const locations: Location[] = [
  {
    id: 'cavalry-ground',
    name: 'Cavalry Ground',
    region: 'South Lahore',
    description: 'Our primary headquarters, perfectly situated to serve the elegant residential community of Cavalry Ground and surrounding military estates.',
    keyAreas: ['Street 1-15', 'Main Boulevard', 'Cavalry Flats', 'Firdous Market Area']
  },
  {
    id: 'dha-lahore',
    name: 'DHA Lahore',
    region: 'Premium Residential',
    description: 'Specialized deep cleaning for Phases 1 through 9. We handle large corner plots and modern architecture with specialized equipment.',
    keyAreas: ['Phase 5', 'Phase 6', 'DHA Raya', 'Phase 3 Commercial', 'Phase 8 Ex-Park View']
  },
  {
    id: 'gulberg-lahore',
    name: 'Gulberg',
    region: 'Commercial & High-End',
    description: 'Catering to high-rise apartments and prestigious corporate offices in the heart of Lahore\'s business district.',
    keyAreas: ['Hali Road', 'M.M. Alam Road', 'Gulberg 2 & 3', 'Liberty', 'Main Boulevard Gulberg']
  },
  {
    id: 'model-town',
    name: 'Model Town',
    region: 'Heritage Residential',
    description: 'Expertise in cleaning heritage bungalows and large estates in Model Town, focusing on preserving premium wood and flooring treatments.',
    keyAreas: ['Block C', 'Block G', 'Model Town Link Road', 'Garden Town Border']
  }
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  feedback: string;
  rating: number;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    role: 'Homeowner, DHA Phase 6',
    feedback: 'Absolutely impressive! The team spent 8 hours deep cleaning my new villa. The attention to detail on the kitchen cabinets and floor grout was unlike anything I\'ve seen in Lahore before.',
    rating: 5,
    location: 'DHA Phase 6'
  },
  {
    id: '2',
    name: 'Sarah Sheikh',
    role: 'Managing Director, Boutique Studio',
    feedback: 'We use HOME DEEP CLEANERS for our monthly commercial sanitization. They are reliable, professional, and the hospital-grade equipment they use gives us peace of mind.',
    rating: 5,
    location: 'Gulberg'
  },
  {
    id: '3',
    name: 'Omar Farooq',
    role: 'Resident, Cavalry Ground',
    feedback: 'Best sofa cleaning service in town. They removed stains that were there for years. The quick-dry technology actually works – we could use the lounge by evening.',
    rating: 5,
    location: 'Cavalry Ground'
  },
];

export const services: Service[] = [
  {
    id: 'house-cleaning',
    name: 'Full House Deep Cleaning',
    description: 'Complete top-to-bottom sanitization of every room in your home.',
    longDescription: 'Our signature service covers everything from ceiling fans to floor scrubbing. We use hospital-grade disinfectants and steam cleaning technology to eliminate 99.9% of bacteria and allergens.',
    iconName: 'Home',
    benefits: ['Eco-friendly chemicals', 'Steam sanitized surfaces', 'Deep carpet vacuuming', 'Cabinet interior cleaning'],
    priceRange: 'PKR 15,000 - 45,000',
    imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sofa-cleaning',
    name: 'Upholstery & Sofa Spa',
    description: 'Restore the texture and color of your furniture with professional extraction.',
    longDescription: 'Specialized fabric treatment that removes deep-seated stains, dust mites, and odors from sofas, armchairs, and curtains without damaging the material.',
    iconName: 'Armchair',
    benefits: ['Quick-dry technology', 'Fabric protection layer', 'Odor neutralization', 'Stain removal guarantee'],
    priceRange: 'PKR 5,000 - 15,000',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'commercial-cleaning',
    name: 'Corporate Sanitization',
    description: 'Maintain a productive and healthy environment for your workplace.',
    longDescription: 'Customized cleaning schedules for offices, retail spaces, and clinics. We focus on high-touch surfaces and common areas to ensure employee wellness.',
    iconName: 'Building2',
    benefits: ['After-hours scheduling', 'Bio-hazard sanitization', 'Floor polishing', 'Glass and window cleaning'],
    priceRange: 'Custom Quote',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'kitchen-deep-clean',
    name: 'Kitchen Degreasing',
    description: 'Heavy-duty removal of grease and grime from ovens, hoods, and cabinets.',
    longDescription: 'Professional kitchen cleaning that targets ventilation systems, tiled backsplashes, and the interior of large appliances.',
    iconName: 'CookingPot',
    benefits: ['Non-toxic degreasers', 'Exhaust fan deep clean', 'Tile grout restoration', 'Appliance detailing'],
    priceRange: 'PKR 8,000 - 20,000',
    imageUrl: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800'
  }
];
