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
  { id: 'rooftop-restaurant', name: 'Rooftop Restaurant', icon: UtensilsCrossed },
  { id: 'function-hall', name: 'Large Function Hall', icon: Presentation },
  { id: 'free-wifi', name: 'Free Wi-Fi', icon: Wifi },
  { id: 'air-conditioning', name: 'Air Conditioning', icon: Wind },
  { id: 'room-service', name: 'Room Service', icon: ConciergeBell },
  { id: 'parking', name: 'Free Parking', icon: ParkingCircle },
  { id: 'swimming-pool', name: 'Swimming Pool', icon: Waves },
  { id: 'beds', name: 'Comfortable Beds', icon: Bed },
];

export const galleryImages: GalleryImage[] = [
  { id: '1', src: 'https://picsum.photos/seed/gallery1/800/600', alt: 'Greek themed rooftop restaurant', hint: 'greek restaurant' },
  { id: '2', src: 'https://picsum.photos/seed/gallery2/800/600', alt: 'Rooftop restaurant at night', hint: 'rooftop dining' },
  { id: '3', src: 'https://picsum.photos/seed/gallery3/800/600', alt: 'Delicious vegetarian greek food', hint: 'greek food' },
  { id: '4', src: 'https://picsum.photos/seed/gallery4/800/600', alt: 'Rooftop restaurant ambience', hint: 'restaurant ambiance' },
  { id: '5', src: 'https://picsum.photos/seed/gallery5/800/600', alt: 'Outdoor seating with city view', hint: 'outdoor seating' },
  { id: '6', src: 'https://picsum.photos/seed/gallery6/800/600', alt: 'Spacious AC function hall for events', hint: 'function hall' },
  { id: '7', src: 'https://picsum.photos/seed/gallery7/800/600', alt: 'Function hall setup for a wedding', hint: 'wedding hall' },
  { id: '8', src: 'https://picsum.photos/seed/gallery8/800/600', alt: 'Large conference in function hall', hint: 'conference room' },
  { id: '9', src: 'https://picsum.photos/seed/gallery9/800/600', alt: 'Elegant decoration in the event hall', hint: 'event decoration' },
  { id: '10', src: 'https://picsum.photos/seed/gallery10/800/600', alt: 'Stage setup in the function hall', hint: 'event stage' },
  { id: '11', src: 'https://picsum.photos/seed/gallery11/800/600', alt: 'Hotel Deluxe Room', hint: 'hotel room' },
  { id: '12', src: 'https://picsum.photos/seed/gallery12/800/600', alt: 'Hotel Exterior', hint: 'hotel facade' },
];
