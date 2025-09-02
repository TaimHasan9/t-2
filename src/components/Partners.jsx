// src/components/Partners.jsx
import React from 'react';

const Partners = () => {
  const partners = [
    {
      id: 1,
      name: 'Japan Airlines',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Japan_Airlines_Logo_%282%29.svg',
      url: '#'
    },
    {
      id: 2,
      name: 'ANA',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/ANA_logo.svg',
      url: '#'
    },
    {
      id: 3,
      name: 'JR Pass',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Japan_Rail_Pass_Logo.svg',
      url: '#'
    },
    {
      id: 4,
      name: 'JTB',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/JTB_Logo.svg',
      url: '#'
    },
    {
      id: 5,
      name: 'Hyatt',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Hyatt_Logo.svg',
      url: '#'
    },
    {
      id: 6,
      name: 'Marriott',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Marriott_Hotels_Resorts_Suites_logo.svg',
      url: '#'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Our Partners</h2>
        <div className="grid items-center grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <a
              key={partner.id}
              href={partner.url}
              className="flex justify-center transition-all duration-300 grayscale hover:grayscale-0"
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="object-contain h-12"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;