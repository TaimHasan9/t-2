// src/pages/TourDetails.jsx
import React from 'react';

const TourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Tour Package Details</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover the details of our exciting tour packages designed for an unforgettable Japan experience.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Select a Specific Tour</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Please select a specific tour from our main tours page to view detailed information.
          </p>
          <a href="/tours" className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Back to Tours
          </a>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;