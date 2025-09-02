// src/components/Destinations.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Destinations = () => {
  const destinations = [
    {
      id: 1,
      name: 'Coxs bazar',
      image: 'https://tbbd-flight.s3.ap-southeast-1.amazonaws.com/blog1arb4VjtxhzvyUzrt9bZzuI-hlEst52F.jpg'
    },
    {
      id: 2,
      name: 'Saint martin',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2wL80_1IV362pFMi8vOmljm259vSIn1qLUA&s'
    },
    {
      id: 3,
      name: 'Bandarban',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZR7BkCpk6cohoPqbW-Oeu3eR9QfU2_1fH4w&s'
    },
    {
      id: 4,
      name: 'Sylhet',
      image: 'https://cosmosgroup.sgp1.digitaloceanspaces.com/news/9782559_best%20tea%20gardens%20Bangladesh.jpg'
    },
    {
      id: 5,
      name: 'Rangamati',
      image: 'https://www.bangladeshtravelandtours.com/wp-content/uploads/2023/04/85.jpg'
    },
    {
      id: 6,
      name: 'Dhaka',
      image: 'https://content.r9cdn.net/rimg/dimg/c9/06/8d4fe0d8-city-28030-164fcc85915.jpg?width=1366&height=768&xhint=1477&yhint=1081&crop=true'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Popular Destinations</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {destinations.map((destination) => (
            <Link key={destination.id} to={`/destination/${destination.name.toLowerCase()}`} className="relative overflow-hidden rounded-lg cursor-pointer group">
              <img 
                src={destination.image} 
                alt={destination.name}
                className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-black bg-opacity-40">
                <h3 className="p-4 text-lg font-semibold text-white">{destination.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;