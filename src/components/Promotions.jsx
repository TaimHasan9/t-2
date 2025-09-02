// src/components/Promotions.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Promotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'JCB Card Exclusive',
      description: 'Unlock 5% Discount Bliss: Exclusive to JCB Cards Issued in Indonesia',
      image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      buttonText: 'Learn More'
    },
    {
      id: 2,
      title: 'Preferred Hotels',
      description: 'Discover Luxury and Comfort with Premium Benefits',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      buttonText: 'Learn More'
    },
    {
      id: 3,
      title: 'Seasonal Special',
      description: 'Booking date from October 1st, 2024 to December 31st, 2025',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      buttonText: 'View Details'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Special Promotions</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {promotions.map((promo) => (
            <div key={promo.id} className="overflow-hidden transition-transform duration-300 bg-white shadow-md rounded-xl hover:scale-105 hover:shadow-lg">
              <img src={promo.image} alt={promo.title} className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{promo.title}</h3>
                <p className="mb-4 text-gray-600">{promo.description}</p>
                <Link to="/special-promotions" className="font-semibold text-red-600 hover:text-red-700">
                  {promo.buttonText} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promotions;