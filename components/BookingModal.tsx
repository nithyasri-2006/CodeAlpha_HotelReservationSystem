
import React, { useState } from 'react';
import { Room, Reservation } from '../types';

interface BookingModalProps {
  room: Room;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reservation: Reservation) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, isOpen, onClose, onConfirm }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  if (!isOpen) return null;

  const calculateDays = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const total = calculateDays() * room.pricePerNight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      const reservation: Reservation = {
        id: Math.random().toString(36).substr(2, 9),
        roomId: room.id,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guestName: formData.name,
        guestEmail: formData.email,
        totalPrice: total,
        status: 'confirmed',
        bookedAt: new Date().toISOString()
      };
      onConfirm(reservation);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Complete Reservation</h2>
            <p className="text-sm text-slate-500">{room.name} • {room.category}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {step === 1 ? (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Check-in</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.checkIn}
                    onChange={e => setFormData({...formData, checkIn: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Check-out</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.checkOut}
                    onChange={e => setFormData({...formData, checkOut: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Guest Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className="bg-slate-50 p-4 rounded-xl mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-semibold">{calculateDays()} nights</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-slate-200 mt-2 pt-2">
                  <span>Total Amount</span>
                  <span className="text-indigo-600">${total}</span>
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700">Card Number</label>
                <input 
                  type="text" 
                  placeholder="0000 0000 0000 0000"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.cardNumber}
                  onChange={e => setFormData({...formData, cardNumber: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">Expiry (MM/YY)</label>
                  <input 
                    type="text" 
                    placeholder="12/26"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.expiry}
                    onChange={e => setFormData({...formData, expiry: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700">CVV</label>
                  <input 
                    type="text" 
                    placeholder="123"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.cvv}
                    onChange={e => setFormData({...formData, cvv: e.target.value})}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 flex gap-3">
            {step === 2 && (
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-colors"
              >
                Back
              </button>
            )}
            <button 
              type="submit"
              className="flex-[2] py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              {step === 1 ? 'Next: Payment' : `Confirm & Pay $${total}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
