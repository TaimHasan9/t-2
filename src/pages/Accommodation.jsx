import React from 'react';

const Accommodation = () => {
  const accommodationTypes = [
    {
      id: 1,
      title: 'Luxury Hotels',
      description: '5-star international hotels with premium amenities and services',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Traditional Ryokan',
      description: 'Authentic Japanese inns with tatami rooms and hot spring baths',
      image: 'https://images.unsplash.com/photo-1582058091505-6b8c3a6c9a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Business Hotels',
      description: 'Comfortable and convenient hotels for business travelers',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      title: 'Minshuku',
      description: 'Family-run guesthouses offering local hospitality',
      image: 'https://images.unsplash.com/photo-1555854871-df282e7d44c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 5,
      title: 'Temple Lodgings',
      description: 'Unique stays in Buddhist temples with meditation experiences',
      image: 'https://images.unsplash.com/photo-1580309237429-661ea7cd1d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 6,
      title: 'Vacation Rentals',
      description: 'Private apartments and houses for extended stays',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Accommodation</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover the perfect place to stay during your Japan journey, from luxury hotels to traditional ryokans.
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {accommodationTypes.map((type) => (
              <div key={type.id} className="overflow-hidden transition-transform duration-300 bg-white shadow-md rounded-xl hover:scale-105">
                <img src={type.image} alt={type.title} className="object-cover w-full h-48" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{type.title}</h3>
                  <p className="mb-4 text-gray-600">{type.description}</p>
                  <button className="font-semibold text-red-600 hover:text-red-700">
                    Explore Options →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-3xl font-bold text-center">Need Help Choosing Accommodation?</h2>
            <div className="p-8 bg-gray-100 rounded-xl">
              <p className="mb-6 text-lg">
                Our travel experts can recommend the perfect accommodation based on your preferences, budget, and itinerary. We have partnerships with premium properties across Japan to ensure you have the best experience.
              </p>
              <div className="text-center">
                <button className="px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
                  Get Personalized Recommendations
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accommodation;