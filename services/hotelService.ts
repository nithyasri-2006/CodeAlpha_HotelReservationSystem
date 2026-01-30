
import { Reservation } from '../types';

const STORAGE_KEY = 'luxestay_bookings';

export const getBookings = (): Reservation[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveBooking = (reservation: Reservation): void => {
  const bookings = getBookings();
  bookings.push(reservation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const cancelBooking = (id: string): void => {
  const bookings = getBookings();
  const updated = bookings.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteBooking = (id: string): void => {
  const bookings = getBookings();
  const updated = bookings.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};
