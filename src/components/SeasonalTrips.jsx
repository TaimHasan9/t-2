// src/components/SeasonalTrips.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const SeasonalTrips = () => {
  return (
    <section className="py-20 bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
      <div className="py-20 bg-black bg-opacity-60">
        <div className="container px-4 mx-auto text-center text-white">
          <h2 className="mb-6 text-4xl font-bold">Seasonal Trips</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Experience Japan's beauty in every season with our specially curated trips
          </p>
          <Link to="/seasonal-offers" className="inline-block px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Explore Seasonal Offers
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SeasonalTrips;