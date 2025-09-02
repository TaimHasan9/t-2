import React from 'react';

const AccommodationTypes = () => {
  const accommodationTypes = [
    {
      id: 1,
      title: 'Luxury Accommodation',
      description: '5-star international hotels with premium amenities and services',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Experience the pinnacle of comfort and service at Japan\'s finest luxury hotels. Enjoy spacious rooms, exceptional dining, spa facilities, and concierge services that cater to your every need.'
    },
    {
      id: 2,
      title: 'Traditional Ryokan',
      description: 'Authentic Japanese inns with tatami rooms and hot spring baths',
      image: 'https://images.unsplash.com/photo-1582058091505-6b8c3a6c9a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Immerse yourself in traditional Japanese hospitality at a ryokan. Sleep on futon beds in tatami-mat rooms, enjoy multi-course kaiseki meals, and relax in natural hot spring baths.'
    },
    {
      id: 3,
      title: 'City Hotels',
      description: 'Comfortable and convenient hotels for business and leisure travelers',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      details: 'Well-located hotels offering modern amenities, comfortable rooms, and easy access to transportation and attractions. Perfect for travelers who value convenience and efficiency.'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Accommodation Types</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover the perfect place to stay during your Japan journey.
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {accommodationTypes.map((type) => (
              <div key={type.id} className="overflow-hidden bg-white shadow-lg rounded-xl">
                <img src={type.image} alt={type.title} className="object-cover w-full h-48" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{type.title}</h3>
                  <p className="mb-4 text-gray-600">{type.description}</p>
                  <p className="mb-6 text-gray-700">{type.details}</p>
                  <button className="w-full px-6 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                    View Options
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Need Help Choosing?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Our travel experts can recommend the perfect accommodation based on your preferences, budget, and itinerary.
          </p>
          <button className="px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Get Personalized Recommendations
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccommodationTypes;