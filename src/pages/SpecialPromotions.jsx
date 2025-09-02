import React from 'react';

const SpecialPromotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'JCB Card Exclusive',
      description: 'Unlock 5% Discount Bliss: Exclusive to JCB Cards Issued in Indonesia',
      image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Book with your JCB card issued in Indonesia and enjoy an exclusive 5% discount on all our services. This promotion is valid from October 1st, 2024 to December 31st, 2025 and applies to all services except accommodation.'
    },
    {
      id: 2,
      title: 'Preferred Hotels',
      description: 'Discover Luxury and Comfort with Premium Benefits',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Enjoy special benefits when booking through our preferred hotel partners. Get complimentary upgrades, late check-out, and exclusive amenities at luxury properties across Japan.'
    },
    {
      id: 3,
      title: 'Seasonal Special',
      description: 'Booking date from October 1st, 2024 to December 31st, 2025',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Take advantage of our seasonal special offers for travel between October 2024 and December 2025. Enjoy special rates and added benefits during this period.'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Special Promotions</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Exclusive offers and discounts to make your Japan journey even more special.
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promo) => (
              <div key={promo.id} className="overflow-hidden bg-white shadow-lg rounded-xl">
                <img src={promo.image} alt={promo.title} className="object-cover w-full h-48" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{promo.title}</h3>
                  <p className="mb-4 text-gray-600">{promo.description}</p>
                  <p className="mb-6 text-gray-700">{promo.details}</p>
                  <button className="w-full px-6 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Terms & Conditions</h2>
          <div className="max-w-3xl p-8 mx-auto text-left bg-gray-100 rounded-lg">
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>Promotions are subject to availability and may change without notice</li>
              <li>Some offers cannot be combined with other discounts</li>
              <li>Advance booking may be required</li>
              <li>Blackout dates may apply during peak seasons</li>
              <li>Specific terms and conditions apply to each promotion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialPromotions;