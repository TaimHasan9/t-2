// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative flex items-center justify-center h-screen bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative z-10 px-4 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold md:text-6xl">Your Dream Trip Starts Here</h1>
        <p className="max-w-3xl mx-auto mb-8 text-xl md:text-2xl">
          Experience the beauty and culture of  with our exclusive private tours
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/tours" className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Explore Tours
          </Link>
          <Link to="/custom-tours" className="px-8 py-3 text-lg font-semibold text-white bg-transparent border-2 border-white rounded-lg hover:bg-white/20">
            Customize Trip
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;