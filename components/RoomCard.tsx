
import React from 'react';
import { Room } from '../types';

interface RoomCardProps {
  room: Room;
  onBook: (room: Room) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col group border border-slate-100">
      <div className="relative h-60 overflow-hidden">
        <img 
          src={room.imageUrl} 
          alt={room.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-slate-700 shadow-sm uppercase tracking-wider">
          {room.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-800">{room.name}</h3>
          <p className="text-lg font-bold text-indigo-600">${room.pricePerNight}<span className="text-sm text-slate-400 font-normal">/night</span></p>
        </div>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">
          {room.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
              {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="text-[10px] text-slate-400 px-1 py-1">+{room.amenities.length - 3} more</span>
          )}
        </div>
        <button 
          onClick={() => onBook(room)}
          className="mt-auto w-full py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-indigo-600 transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
