import type { Room, Amenity, GalleryImage } from './types';
import { Bed, Presentation, UtensilsCrossed, Waves, Wifi, Wind, ConciergeBell, ParkingCircle } from 'lucide-react';

export const rooms: Room[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    description: 'Elegantly designed for your comfort, offering a serene city view.',
    features: ['Air Conditioning', 'Flat-screen TV', 'Mini Bar', 'Free Wi-Fi'],
    bedding: '1 King Bed',
    size: '300 sq. ft.',
    price: 3500,
    imageUrl: 'https://picsum.photos/seed/deluxe-room/800/600',
    imageHint: 'modern hotel room',
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    description: 'A spacious suite with a separate living area, perfect for business travelers.',
    features: ['Separate Living Area', 'Work Desk', 'Coffee Maker', 'Premium Toiletries'],
    bedding: '1 King Bed',
    size: '500 sq. ft.',
    price: 5500,
    imageUrl: 'https://picsum.photos/seed/executive-suite/800/600',
    imageHint: 'luxury hotel suite',
  },
  {
    id: 'family-room',
    name: 'Family Room',
    description: 'Comfortably accommodates a family with ample space and essential amenities.',
    features: ['Interconnected Rooms Option', 'Sofa Bed', 'Two Bathrooms', 'Kids TV Channels'],
    bedding: '1 King Bed & 2 Twin Beds',
    size: '600 sq. ft.',
    price: 6500,
    imageUrl: 'https://picsum.photos/seed/family-room/800/600',
    imageHint: 'spacious hotel room',
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    description: 'Enjoy enhanced comfort and luxury with our premium room offerings.',
    features: ['Upgraded Furnishings', 'Pool View', 'Complimentary Breakfast', 'Late Check-out'],
    bedding: '1 King Bed or 2 Twin Beds',
    size: '350 sq. ft.',
    price: 4500,
    imageUrl: 'https://picsum.photos/seed/premium-room/800/600',
    imageHint: 'elegant hotel room',
  },
];

export const amenities: Amenity[] = [
  { id: 'swimming-pool', name: 'Swimming Pool', icon: Waves },
  { id: 'restaurant', name: 'Restaurant', icon: UtensilsCrossed },
  { id: 'free-wifi', name: 'Free Wi-Fi', icon: Wifi },
  { id: 'conference-hall', name: 'Conference Hall', icon: Presentation },
  { id: 'air-conditioning', name: 'Air Conditioning', icon: Wind },
  { id: 'room-service', name: 'Room Service', icon: ConciergeBell },
  { id: 'parking', name: 'Free Parking', icon: ParkingCircle },
  { id: 'beds', name: 'Comfortable Beds', icon: Bed },
];

export const galleryImages: GalleryImage[] = [
  { id: '1', src: 'https://picsum.photos/seed/gallery1/800/600', alt: 'Hotel Lobby', hint: 'hotel lobby' },
  { id: '2', src: 'https://picsum.photos/seed/gallery2/800/600', alt: 'Hotel Exterior at Night', hint: 'hotel exterior' },
  { id: '3', src: 'https://picsum.photos/seed/gallery3/800/600', alt: 'Swimming Pool Area', hint: 'swimming pool' },
  { id: '4', src: 'https://picsum.photos/seed/gallery4/800/600', alt: 'Restaurant Interior', hint: 'restaurant interior' },
  { id: '5', src: 'https://picsum.photos/seed/gallery5/800/600', alt: 'Deluxe Room View', hint: 'hotel room' },
  { id: '6', src: 'https://picsum.photos/seed/gallery6/800/600', alt: 'Conference Hall Setup', hint: 'conference hall' },
  { id: '7', src: 'https://picsum.photos/seed/gallery7/800/600', alt: 'Hotel Garden', hint: 'hotel garden' },
  { id: '8', src: 'https://picsum.photos/seed/gallery8/800/600', alt: 'Gym Facilities', hint: 'hotel gym' },
  { id: '9', src: 'https://picsum.photos/seed/gallery9/800/600', alt: 'Suite Living Area', hint: 'hotel suite' },
  { id: '10', src: 'https://picsum.photos/seed/gallery10/800/600', alt: 'Rooftop View', hint: 'rooftop view' },
  { id: '11', src: 'https://picsum.photos/seed/gallery11/800/600', alt: 'Spa and Wellness Center', hint: 'spa wellness' },
  { id: '12', src: 'https://picsum.photos/seed/gallery12/800/600', alt: 'Hotel Facade', hint: 'hotel facade' },
];
