// src/components/StayOptions.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const StayOptions = () => {
  const options = [
    {
      id: 1,
      title: 'Luxury Accommodation',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      buttonText: 'Explore'
    },
    {
      id: 2,
      title: 'Traditional Ryokan',
      image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/36/af/c9/caption.jpg?w=1200&h=700&s=1&cx=1000&cy=666&chk=v1_ca76d5cfac328e8fcf15',
      buttonText: 'Discover'
    },
    {
      id: 3,
      title: 'City Hotels',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      buttonText: 'View Options'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Choose Your Stay</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {options.map((option) => (
            <div key={option.id} className="overflow-hidden transition-all duration-300 bg-white shadow-md rounded-xl hover:shadow-lg hover:scale-105">
              <img src={option.image} alt={option.title} className="object-cover w-full h-56" />
              <div className="p-6 text-center">
                <h3 className="mb-4 text-xl font-semibold">{option.title}</h3>
                <Link to="/accommodation-types" className="inline-block px-6 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                  {option.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StayOptions;