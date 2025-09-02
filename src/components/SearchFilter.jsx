// src/components/SearchFilter.jsx
import React, { useState } from 'react';

const SearchFilter = () => {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(1);

  return (
    <div className="container mx-auto px-4 -mt-16 relative z-20">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
            <input
              type="text"
              placeholder="Where to?"
              className="w-full p-3 border border-gray-300 rounded-lg"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg font-semibold">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;