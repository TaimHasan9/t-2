// src/components/LuxuryExperience.jsx
import React from 'react';

const LuxuryExperience = () => {
  return (
     <div className="relative flex items-center justify-center h-screen bg-center bg-cover" style={{ backgroundImage: "url('https://www.insignia.com/wp-content/uploads/2024/05/Insignia-luxury-travel2-1024x682.jpg')" }}>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative z-10 px-4 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold md:text-6xl">Luxury Experiences</h1>
        <p className="max-w-3xl mx-auto mb-8 text-xl md:text-2xl">
           Experience the epitome of opulence and elegance with our exclusive luxury tours. 
              Whether you desire to savor the final bottle of a rare, exquisite whiskey or attend 
              an invitation-only dining affair with a world-renowned chef, we offer you exclusive 
              access to Japan's most opulent and coveted experiences.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
         <button className="px-6 py-2 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            VIEW ALL EVENTS
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default LuxuryExperience;