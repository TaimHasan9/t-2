// src/pages/Tours.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Tours = () => {
  const tourCategories = [
    {
      id: 1,
      title: 'Cultural Tours',
      description: 'Immerse yourself in Japan\'s rich cultural heritage with visits to ancient temples, traditional crafts, and historical sites.',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/cultural-tour-details'
    },
    {
      id: 2,
      title: 'Food Tours',
      description: 'Savor the flavors of Japan with guided culinary experiences, from street food to Michelin-starred restaurants.',
      image: 'https://images.unsplash.com/photo-1569058242252-623df46b5025?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/food-tour-details'
    },
    {
      id: 3,
      title: 'Nature & Adventure',
      description: 'Explore Japan\'s breathtaking natural landscapes, from majestic mountains to pristine coastlines.',
      image: 'https://media.istockphoto.com/id/904172104/photo/weve-made-it-all-this-way-i-am-proud.jpg?s=612x612&w=0&k=20&c=MewnsAhbeGRcMBN9_ZKhThmqPK6c8nCT8XYk5ZM_hdg=',
      link: '/nature-tour-details'
    },
    {
      id: 4,
      title: 'Pop Culture',
      description: 'Dive into Japan\'s vibrant pop culture scene, including anime, manga, and fashion districts.',
      image: 'https://images.unsplash.com/photo-1598520106830-8c45c2035460?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/popculture-tour-details'
    },
    {
      id: 5,
      title: 'Wellness & Relaxation',
      description: 'Rejuvenate your mind and body with traditional onsens, spa treatments, and meditation retreats.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/wellness-tour-details'
    },
    {
      id: 6,
      title: 'Seasonal Specials',
      description: 'Experience Japan\'s unique seasonal attractions, from cherry blossoms in spring to winter illuminations.',
      image: 'https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/xkdarnij/ba4a02ac-6b4e-4f63-8e9b-a9fce4a4f2dc',
      link: '/seasonal-tour-details'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Our Tour Packages</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover Japan through our carefully curated tour packages, designed to provide unforgettable experiences for every type of traveler.
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tourCategories.map((category) => (
              <div key={category.id} className="overflow-hidden transition-transform duration-300 bg-white shadow-md rounded-xl hover:scale-105">
                <img src={category.image} alt={category.title} className="object-cover w-full h-48" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{category.title}</h3>
                  <p className="mb-4 text-gray-600">{category.description}</p>
                  <Link to={category.link} className="inline-block px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Can't Find What You're Looking For?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Our travel experts can create a completely customized itinerary tailored to your specific interests and preferences.
          </p>
          <Link to="/custom-tours" className="inline-block px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Request a Custom Tour
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Tours;