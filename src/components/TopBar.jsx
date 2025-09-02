// src/components/TopBar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <div className="hidden py-2 text-white bg-gray-900 md:block">
      <div className="container flex items-center justify-between px-4 mx-auto">
        <div className="flex space-x-4 text-sm">
          <span>Tel: (+088) 01878047898</span>
          <span>Email: taimhasan@gmail.com</span>
        </div>
        <Link to="/book-now" className="px-4 py-1 text-sm bg-red-600 rounded hover:bg-red-700">
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default TopBar;