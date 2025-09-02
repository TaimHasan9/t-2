import React from 'react';
import { Link } from 'react-router-dom';

const WellnessTourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Wellness & Relaxation Tour</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Rejuvenate your mind and body with traditional onsens, spa treatments, and meditation retreats.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Wellness Tour" className="object-cover w-full rounded-lg h-96" />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Tour Overview</h2>
              <p className="mb-6 text-gray-700">
                Our Wellness & Relaxation Tour is designed to rejuvenate your mind, body, and spirit. Experience traditional Japanese healing practices, meditate in serene settings, and indulge in luxurious spa treatments.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Tour Highlights</h3>
                <ul className="text-gray-700 list-disc list-inside">
                  <li>Traditional onsen (hot spring) experiences</li>
                  <li>Japanese spa and massage treatments</li>
                  <li>Zen meditation sessions at temples</li>
                  <li>Healthy kaiseki cuisine</li>
                  <li>Forest bathing (shinrin-yoku) experiences</li>
                </ul>
              </div>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                <p className="text-gray-700">5 days / 4 nights</p>
              </div>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Price</h3>
                <p className="text-2xl font-bold text-red-600">From ¥160,000 per person</p>
              </div>
              
              <button className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
  <Link to="/book-now">Book Now</Link>
</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessTourDetails;