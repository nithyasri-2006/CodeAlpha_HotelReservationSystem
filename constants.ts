
import { Room, RoomCategory } from './types';

export const ROOMS: Room[] = [
  {
    id: '1',
    name: 'Cosy Single',
    category: RoomCategory.STANDARD,
    pricePerNight: 85,
    capacity: 1,
    amenities: ['Free WiFi', 'AC', 'TV', 'Coffee Maker'],
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
    description: 'A comfortable and budget-friendly room for solo travelers.'
  },
  {
    id: '2',
    name: 'Standard Double',
    category: RoomCategory.STANDARD,
    pricePerNight: 120,
    capacity: 2,
    amenities: ['Free WiFi', 'AC', 'TV', 'Mini Fridge'],
    imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop',
    description: 'Perfect for couples, offering all essential amenities for a pleasant stay.'
  },
  {
    id: '3',
    name: 'Ocean View Deluxe',
    category: RoomCategory.DELUXE,
    pricePerNight: 210,
    capacity: 2,
    amenities: ['Ocean View', 'Balcony', 'King Bed', 'Rain Shower', 'Room Service'],
    imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop',
    description: 'Wake up to breathtaking ocean views in this elegantly designed room.'
  },
  {
    id: '4',
    name: 'Family Suite',
    category: RoomCategory.SUITE,
    pricePerNight: 350,
    capacity: 4,
    amenities: ['Kitchenette', 'Living Area', '2 Bedrooms', 'Bathtub', 'Smart TV'],
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
    description: 'Spacious accommodation designed specifically for families needing extra room.'
  },
  {
    id: '5',
    name: 'Presidential Suite',
    category: RoomCategory.SUITE,
    pricePerNight: 750,
    capacity: 4,
    amenities: ['Private Pool', 'Personal Chef', 'Jacuzzi', 'Floor-to-Ceiling Windows'],
    imageUrl: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070&auto=format&fit=crop',
    description: 'The ultimate luxury experience with panoramic city views and exclusive services.'
  },
  {
    id: '6',
    name: 'Executive Business Room',
    category: RoomCategory.EXECUTIVE,
    pricePerNight: 180,
    capacity: 2,
    amenities: ['Large Desk', 'Ergonomic Chair', 'Lounge Access', 'Fast WiFi'],
    imageUrl: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop',
    description: 'Optimized for business travelers who need a productive environment.'
  }
];
