import React from 'react';
import { useParams } from 'react-router-dom';

const DestinationDetails = () => {
  const { destination } = useParams();
  
  const destinations = {
    tokyo: {
      name: 'Tokyo',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'Japan\'s bustling capital, where ultramodern meets traditional',
      highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Tokyo Skytree', 'Imperial Palace', 'Tsukiji Fish Market'],
      bestTime: 'Year-round destination',
      duration: '3-5 days minimum'
    },
    kyoto: {
      name: 'Kyoto',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'Japan\'s ancient capital with countless temples and gardens',
      highlights: ['Fushimi Inari Shrine', 'Kinkaku-ji Temple', 'Arashiyama Bamboo Grove', 'Gion District', 'Kiyomizu-dera Temple'],
      bestTime: 'Spring (cherry blossoms) and Fall (foliage)',
      duration: '4-5 days recommended'
    },
    osaka: {
      name: 'Osaka',
      image: 'https://images.unsplash.com/photo-1576675466969-38eeae4b41f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'Dynamic city known for its modern architecture, nightlife and hearty food',
      highlights: ['Osaka Castle', 'Dotonbori', 'Universal Studios Japan', 'Shinsekai', 'Kuromon Market'],
      bestTime: 'Spring and Fall',
      duration: '2-3 days recommended'
    },
    hokkaido: {
      name: 'Hokkaido',
      image: 'https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'Japan\'s northernmost island known for its volcanoes, natural hot springs and ski resorts',
      highlights: ['Sapporo Snow Festival', 'Niseko Ski Resort', 'Asahiyama Zoo', 'Furano Flower Fields', 'Shikisai-no-Oka'],
      bestTime: 'Winter for skiing, Summer for mild weather',
      duration: '5-7 days recommended'
    },
    hiroshima: {
      name: 'Hiroshima',
      image: 'https://images.unsplash.com/photo-1594976600912-4c02d41acddd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'City of peace with moving historical sites and nearby Miyajima Island',
      highlights: ['Hiroshima Peace Memorial Park', 'Itsukushima Shrine', 'Miyajima Island', 'Hiroshima Castle', 'Shukkeien Garden'],
      bestTime: 'Spring and Fall',
      duration: '2-3 days recommended'
    },
    okinawa: {
      name: 'Okinawa',
      image: 'https://images.unsplash.com/photo-1599561217509-10dfc0b1ae0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      description: 'Tropical paradise with unique culture, beautiful beaches, and coral reefs',
      highlights: ['Shuri Castle', 'Okinawa Churaumi Aquarium', 'Kerama Islands', 'Okinawa World', 'Southeast Botanical Gardens'],
      bestTime: 'April to June, October to November',
      duration: '5-7 days recommended'
    }
  };

  const destinationData = destinations[destination] || destinations.tokyo;

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{destinationData.name}</h1>
          <p className="max-w-3xl mx-auto text-xl">
            {destinationData.description}
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src={destinationData.image} alt={destinationData.name} className="object-cover w-full rounded-lg h-96" />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">About {destinationData.name}</h2>
              <p className="mb-6 text-gray-700">
                {destinationData.description} Explore the unique attractions and experiences that make {destinationData.name} a must-visit destination in Japan.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Top Highlights</h3>
                <ul className="text-gray-700 list-disc list-inside">
                  {destinationData.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Best Time to Visit</h3>
                  <p className="text-gray-700">{destinationData.bestTime}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Recommended Duration</h3>
                  <p className="text-gray-700">{destinationData.duration}</p>
                </div>
              </div>
              
              <button className="px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
                Explore {destinationData.name} Tours
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Popular Tours in {destinationData.name}</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
              <img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Cultural Tour" className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Cultural Highlights</h3>
                <p className="mb-4 text-gray-600">Explore the cultural treasures of {destinationData.name}</p>
                <button className="w-full px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                  View Details
                </button>
              </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
              <img src="https://images.unsplash.com/photo-1569058242252-623df46b5025?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Food Tour" className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Food Experience</h3>
                <p className="mb-4 text-gray-600">Taste the local flavors of {destinationData.name}</p>
                <button className="w-full px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                  View Details
                </button>
              </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
              <img src="https://images.unsplash.com/photo-1582058091505-6b8c3a6c9a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Nature Tour" className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Nature Exploration</h3>
                <p className="mb-4 text-gray-600">Discover natural wonders around {destinationData.name}</p>
                <button className="w-full px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;