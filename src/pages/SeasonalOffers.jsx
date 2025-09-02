import React from 'react';
import { Link } from 'react-router-dom';

const SeasonalOffers = () => {
  const seasonalOffers = [
    {
      id: 1,
      title: 'Spring Cherry Blossom',
      season: 'March - May',
      description: 'Experience the magical cherry blossom season in Japan',
      image: 'https://qtxasset.com/cdn-cgi/image/w=384,h=216,f=auto,fit=crop,g=0.5x0.5/https://qtxasset.com/quartz/qcloud1/media/image/cherry-blossom-trees.jpg?VersionId=d046.U3Vo30s0ozA79sA9CNWGGGXFTtu',
      highlights: ['Cherry blossom viewing tours', 'Special hanami picnics', 'Spring festival experiences']
    },
    {
      id: 2,
      title: 'Summer Festivals',
      season: 'June - August',
      description: 'Join vibrant summer festivals across Japan',
      image: 'https://static.independent.co.uk/2024/05/03/07/26120900-73739d0f-6733-4ab6-83bb-642e0d29ed60.jpg',
      highlights: ['Gion Matsuri in Kyoto', 'Fireworks festivals', 'Traditional dance performances']
    },
    {
      id: 3,
      title: 'Autumn Foliage',
      season: 'September - November',
      description: 'Witness Japan\'s stunning autumn colors',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      highlights: ['Foliage viewing spots', 'Autumn food experiences', 'Temple visits in fall colors']
    },
    {
      id: 4,
      title: 'Winter Wonderland',
      season: 'December - February',
      description: 'Enjoy winter sports and illuminations',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      highlights: ['Ski resorts', 'Winter illuminations', 'Hot spring experiences']
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Seasonal Offers</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover Japan's unique seasonal attractions and special offers throughout the year.
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {seasonalOffers.map((offer) => (
              <div key={offer.id} className="overflow-hidden bg-white shadow-lg rounded-xl">
                <img src={offer.image} alt={offer.title} className="object-cover w-full h-64" />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold">{offer.title}</h3>
                    <span className="px-3 py-1 text-sm text-red-800 bg-red-100 rounded-full">{offer.season}</span>
                  </div>
                  <p className="mb-4 text-gray-600">{offer.description}</p>
                  <div className="mb-6">
                    <h4 className="mb-2 font-semibold">Highlights:</h4>
                    <ul className="text-gray-700 list-disc list-inside">
                      {offer.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full px-6 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                    Explore {offer.title} Tours
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Plan Your Seasonal Journey</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Each season in Japan offers unique experiences. Contact us to plan your perfect seasonal adventure.
          </p>
          <button className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
  <Link to="/book-now">Book Now</Link>
</button>
         
        </div>
      </div>
    </div>
  );
};

export default SeasonalOffers;