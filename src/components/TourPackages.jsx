// src/components/TourPackages.jsx
import React from 'react';

const TourPackages = () => {
  const packages = [
    {
      id: 1,
      title: 'Hot Spring Experience',
      description: 'Relax in traditional Japanese onsens with scenic views',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Cultural Adventure',
      description: 'Explore ancient temples and traditional crafts',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzDoccM68zpeH8NfGUcdNX7kFLdf72M61VTw&s'
    },
    {
      id: 3,
      title: 'Gourmet Food Tour',
      description: 'Taste the finest Japanese cuisine with expert guides',
      image: 'https://images.unsplash.com/photo-1569058242252-623df46b5025?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 4,
      title: 'Anime & Pop Culture',
      description: 'Dive into Japan\'s vibrant pop culture scene',
      image: 'https://images.unsplash.com/photo-1598520106830-8c45c2035460?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 5,
      title: 'Nature & Hiking',
      description: 'Discover Japan\'s breathtaking natural landscapes',
      image: 'https://static01.nyt.com/images/2023/05/30/multimedia/22WNT-BEGINNERS-HIKING5-vkmt/22WNT-BEGINNERS-HIKING5-vkmt-videoSixteenByNineJumbo1600.jpg'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Private Tour Packages</h2>
        <div className="flex pb-6 space-x-6 overflow-x-auto scrollbar-hide">
          {packages.map((pkg) => (
            <div key={pkg.id} className="min-w-[300px] bg-white rounded-xl shadow-md overflow-hidden">
              <img src={pkg.image} alt={pkg.title} className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{pkg.title}</h3>
                <p className="mb-4 text-gray-600">{pkg.description}</p>
                <button className="font-semibold text-red-600 hover:text-red-700">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourPackages;