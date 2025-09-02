// src/components/LearnPackages.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const LearnPackages = () => {
  const packages = [
    // packages array
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Travel Insights</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.id} className="overflow-hidden bg-white shadow-md rounded-xl">
              <img src={pkg.image} alt={pkg.title} className="object-cover w-full h-48" />
              <div className="p-6">
                <span className="text-sm text-gray-500">{pkg.date}</span>
                <h3 className="my-2 text-xl font-semibold">{pkg.title}</h3>
                <Link to="/tour-details" className="font-semibold text-red-600 hover:text-red-700">
                  {pkg.buttonText} →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/tours" className="inline-block px-6 py-2 font-semibold text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-600 hover:text-white">
            VIEW ALL TOURS
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LearnPackages;