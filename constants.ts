
import { ServiceCategory, ContactInfo } from './types';

export const CONTACT_DETAILS: ContactInfo = {
  name: "Digital Globe",
  phone: "+94 774134984",
  email: "digitalglob.info@gmail.com",
  address: "Central College Road, (Masjidul Hair Jumma Masjid), Kinniya-05"
};

export const SERVICES: ServiceCategory[] = [
  {
    id: 'digital',
    title: 'Digital Printing',
    description: 'High-speed, high-quality printing for large format and promotional needs.',
    items: ['Banners', 'Vinyl Stickers', 'Posters', 'Floor Graphics'],
    image: 'https://picsum.photos/seed/print1/800/600'
  },
  {
    id: 'sublimation',
    title: 'Sublimation Printing',
    description: 'Vibrant, long-lasting prints transferred onto various materials using heat.',
    items: ['Custom T-Shirts', 'Personalized Mugs', 'Glass Frames', 'Ceramic Tiles'],
    image: 'https://picsum.photos/seed/print2/800/600'
  },
  {
    id: 'offset',
    title: 'Offset Printing',
    description: 'Cost-effective solutions for high-volume commercial printing needs.',
    items: ['Wall Calendars', 'Promotional Leaflets', 'Wedding Invitations', 'Books'],
    image: 'https://picsum.photos/seed/print3/800/600'
  },
  {
    id: 'laser',
    title: 'Laser Printing',
    description: 'Precision printing for professional documents and stationery.',
    items: ['Business Cards', 'Academic Certificates', 'Letterheads', 'Envelopes'],
    image: 'https://picsum.photos/seed/print4/800/600'
  },
  {
    id: 'stamps',
    title: 'Stamps & Seals',
    description: 'Custom rubber and self-inking stamps for official and personal use.',
    items: ['Company Seals', 'Signature Stamps', 'Date Stamps', 'Pocket Stamps'],
    image: 'https://picsum.photos/seed/print5/800/600'
  }
];
