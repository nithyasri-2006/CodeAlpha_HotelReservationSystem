
export enum RoomCategory {
  STANDARD = 'Standard',
  DELUXE = 'Deluxe',
  SUITE = 'Suite',
  EXECUTIVE = 'Executive'
}

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  pricePerNight: number;
  capacity: number;
  amenities: string[];
  imageUrl: string;
  description: string;
}

export interface Reservation {
  id: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  guestEmail: string;
  totalPrice: number;
  status: 'confirmed' | 'cancelled';
  bookedAt: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
