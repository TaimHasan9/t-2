// src/components/CustomizedTrip.jsx
import React from 'react';

const CustomizedTrip = () => {
  return (
    <section className="py-20 text-white bg-black">
      <div className="container px-4 mx-auto text-center">
        <h2 className="mb-6 text-4xl font-bold">Customized Bespoke Tour</h2>
        <p className="max-w-3xl mx-auto mb-8 text-xl">
          Forget about rushing through rigid itineraries or sharing your adventure with strangers. 
          Instead, explore the beauty, serenity, and culinary delights of Bangladesh at your own pace, 
          exactly how you envision it.
        </p>
        <button className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
          CREATE YOUR TRIP
        </button>
      </div>
    </section>
  );
};

export default CustomizedTrip;