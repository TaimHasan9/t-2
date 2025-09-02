import React from 'react';
import { Link } from 'react-router-dom';


const PopCultureTourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Pop Culture Tour</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Dive into Japan's vibrant pop culture scene, including anime, manga, and fashion districts.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src="https://images.unsplash.com/photo-1598520106830-8c45c2035460?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Pop Culture Tour" className="object-cover w-full rounded-lg h-96" />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Tour Overview</h2>
              <p className="mb-6 text-gray-700">
                Our Pop Culture Tour immerses you in Japan's dynamic modern culture. From anime and manga to cutting-edge fashion and technology, experience the vibrant energy of contemporary Japan.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Tour Highlights</h3>
                <ul className="text-gray-700 list-disc list-inside">
                  <li>Akihabara electric town exploration</li>
                  <li>Harajuku fashion district visit</li>
                  <li>Anime and manga museums</li>
                  <li>Ghibli Museum tour (subject to availability)</li>
                  <li>Robot restaurant show experience</li>
                </ul>
              </div>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                <p className="text-gray-700">4 days / 3 nights</p>
              </div>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Price</h3>
                <p className="text-2xl font-bold text-red-600">From ¥110,000 per person</p>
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

export default PopCultureTourDetails;