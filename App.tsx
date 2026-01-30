
import React, { useState, useEffect } from 'react';
import { ROOMS } from './constants';
import { Room, RoomCategory, Reservation } from './types';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import GeminiChat from './components/GeminiChat';
import { getBookings, saveBooking, cancelBooking, deleteBooking } from './services/hotelService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'my-bookings'>('rooms');
  const [selectedCategory, setSelectedCategory] = useState<RoomCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookings, setBookings] = useState<Reservation[]>([]);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<Room | null>(null);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const filteredRooms = ROOMS.filter(room => {
    const matchesCategory = selectedCategory === 'All' || room.category === selectedCategory;
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         room.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleBookingConfirm = (res: Reservation) => {
    saveBooking(res);
    setBookings(getBookings());
    setSelectedRoomForBooking(null);
    setActiveTab('my-bookings');
    alert('Reservation confirmed successfully! Enjoy your stay.');
  };

  const handleCancel = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      cancelBooking(id);
      setBookings(getBookings());
    }
  };

  const handleDelete = (id: string) => {
    deleteBooking(id);
    setBookings(getBookings());
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation Header */}
      <header className="sticky top-0 z-30 glass-effect border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('rooms')}>
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">LuxeStay</h1>
          </div>
          
          <nav className="flex bg-slate-100 p-1 rounded-2xl">
            <button 
              onClick={() => setActiveTab('rooms')}
              className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === 'rooms' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Explore Rooms
            </button>
            <button 
              onClick={() => setActiveTab('my-bookings')}
              className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${activeTab === 'my-bookings' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
            >
              My Bookings
              {bookings.filter(b => b.status === 'confirmed').length > 0 && (
                <span className="w-5 h-5 flex items-center justify-center bg-indigo-600 text-white text-[10px] rounded-full">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'rooms' ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero & Filters */}
            <div className="relative rounded-3xl overflow-hidden h-80 flex items-center justify-center text-center p-6 mb-12">
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover brightness-[0.4]" alt="Hero" />
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight">Find Your Perfect Sanctuary</h2>
                <p className="text-lg text-slate-200 mb-8">Discover luxury, comfort, and unforgettable experiences in our handpicked rooms.</p>
                
                <div className="flex bg-white p-2 rounded-2xl shadow-xl flex-col sm:flex-row gap-2">
                  <div className="flex-1 relative">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                    <input 
                      type="text" 
                      placeholder="Where do you want to stay?" 
                      className="w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none text-slate-700"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex bg-slate-50 rounded-xl p-1 gap-1 overflow-x-auto no-scrollbar whitespace-nowrap">
                    {['All', ...Object.values(RoomCategory)].map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat as any)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-200'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Room Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredRooms.length > 0 ? (
                filteredRooms.map(room => (
                  <RoomCard key={room.id} room={room} onBook={(r) => setSelectedRoomForBooking(r)} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-700">No rooms found</h3>
                  <p className="text-slate-500">Try adjusting your filters or search query.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-top-4 duration-500">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Your Reservations</h2>
            
            {bookings.length > 0 ? (
              <div className="space-y-6">
                {bookings.sort((a, b) => new Date(b.bookedAt).getTime() - new Date(a.bookedAt).getTime()).map(booking => {
                  const room = ROOMS.find(r => r.id === booking.roomId);
                  return (
                    <div key={booking.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-all">
                      <div className="w-full sm:w-64 h-48 sm:h-auto overflow-hidden">
                        <img src={room?.imageUrl} alt={room?.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-slate-800">{room?.name}</h3>
                              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {booking.status}
                              </span>
                            </div>
                            <p className="text-xl font-bold text-indigo-600">${booking.totalPrice}</p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-bold text-slate-400">Check-in</p>
                              <p className="font-semibold text-slate-700">{new Date(booking.checkIn).toLocaleDateString()}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] uppercase font-bold text-slate-400">Check-out</p>
                              <p className="font-semibold text-slate-700">{new Date(booking.checkOut).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex justify-between items-center border-t border-slate-50 pt-4">
                          <p className="text-xs text-slate-400 italic">Booked on {new Date(booking.bookedAt).toLocaleDateString()}</p>
                          <div className="flex gap-2">
                            {booking.status === 'confirmed' ? (
                              <button 
                                onClick={() => handleCancel(booking.id)}
                                className="px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                              >
                                Cancel Reservation
                              </button>
                            ) : (
                              <button 
                                onClick={() => handleDelete(booking.id)}
                                className="px-4 py-2 text-sm font-semibold text-slate-400 hover:bg-slate-100 rounded-xl transition-colors"
                              >
                                Delete Record
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                </div>
                <h3 className="text-lg font-bold text-slate-700">No reservations yet</h3>
                <p className="text-slate-500 mb-6">Start exploring our rooms to book your next getaway.</p>
                <button 
                  onClick={() => setActiveTab('rooms')}
                  className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
                >
                  Explore Rooms
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 mt-20 pt-10 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h1 className="text-xl font-bold text-slate-900">LuxeStay</h1>
            </div>
            <p className="text-slate-500 text-sm">Providing exceptional hospitality and luxury stays across the globe since 2010.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-800">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="hover:text-indigo-600 cursor-pointer">About Us</li>
              <li className="hover:text-indigo-600 cursor-pointer">Special Offers</li>
              <li className="hover:text-indigo-600 cursor-pointer">Gift Cards</li>
              <li className="hover:text-indigo-600 cursor-pointer">Support</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-800">Categories</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="hover:text-indigo-600 cursor-pointer">Suites</li>
              <li className="hover:text-indigo-600 cursor-pointer">Deluxe Rooms</li>
              <li className="hover:text-indigo-600 cursor-pointer">Executive Floor</li>
              <li className="hover:text-indigo-600 cursor-pointer">Standard</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-slate-800">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>123 Luxury Lane, Paradise City</li>
              <li>+1 (555) 123-4567</li>
              <li>concierge@luxestay.com</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {selectedRoomForBooking && (
        <BookingModal 
          isOpen={!!selectedRoomForBooking}
          room={selectedRoomForBooking}
          onClose={() => setSelectedRoomForBooking(null)}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* AI Chat Widget */}
      <GeminiChat />
    </div>
  );
};

export default App;
