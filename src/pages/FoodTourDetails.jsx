// src/pages/FoodTourDetails.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const FoodTourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Food Tour Package</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Savor the flavors of Japan with guided culinary experiences, from street food to Michelin-starred restaurants.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src="https://images.unsplash.com/photo-1569058242252-623df46b5025?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Food Tour" className="object-cover w-full rounded-lg h-96" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <img src="https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Sushi" className="object-cover w-full h-48 rounded-lg" />
                <img src="https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Ramen" className="object-cover w-full h-48 rounded-lg" />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Tour Overview</h2>
              <p className="mb-6 text-gray-700">
                Our Food Tour Package offers a culinary journey through Japan's diverse food culture. From sushi-making classes to street food tours, experience the authentic flavors that make Japanese cuisine world-famous.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Tour Highlights</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Sushi-making workshop with a master chef in Tokyo</li>
                  <li>Osaka street food tour in Dotonbori district</li>
                  <li>Ramen tasting at legendary shops in Hakata</li>
                  <li>Sake brewery visit and tasting session</li>
                  <li>Traditional kaiseki dinner experience in Kyoto</li>
                  <li>Tsukiji fish market visit (outer market)</li>
                  <li>Wagyu beef tasting experience</li>
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                  <p className="text-gray-700">6 days / 5 nights</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Group Size</h3>
                  <p className="text-gray-700">Max 10 people</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Food Experiences</h3>
                  <p className="text-gray-700">15+ culinary experiences</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Price</h3>
                  <p className="text-2xl font-bold text-red-600">From $175,000 per person</p>
                </div>
              </div>
              
              <Link to="/book-now" className="inline-block px-8 py-3 mr-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
                Book Now
              </Link>
              <button className="px-8 py-3 text-lg font-semibold text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white">
                Download Itinerary
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Detailed Itinerary</h2>
          
          <div className="space-y-8">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 1: Tokyo Arrival & Sushi Introduction</h3>
              <p className="mb-2 text-gray-700">• Arrival at Narita/Haneda Airport</p>
              <p className="mb-2 text-gray-700">• Welcome dinner at a traditional sushi restaurant</p>
              <p className="mb-2 text-gray-700">• Introduction to Japanese dining etiquette</p>
              <p className="text-gray-700">• Hotel check-in and orientation</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 2: Tokyo Food Exploration</h3>
              <p className="mb-2 text-gray-700">• Tsukiji outer market visit</p>
              <p className="mb-2 text-gray-700">• Sushi-making workshop with master chef</p>
              <p className="mb-2 text-gray-700">• Ramen tasting in Shimbashi district</p>
              <p className="text-gray-700">• Evening izakaya (Japanese pub) experience</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 3: Osaka Street Food Adventure</h3>
              <p className="mb-2 text-gray-700">• Shinkansen bullet train to Osaka</p>
              <p className="mb-2 text-gray-700">• Dotonbori street food tour</p>
              <p className="mb-2 text-gray-700">• Takoyaki and okonomiyaki cooking demo</p>
              <p className="text-gray-700">• Kuromon Ichiba Market visit</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 4: Kyoto Culinary Traditions</h3>
              <p className="mb-2 text-gray-700">• Travel to Kyoto</p>
              <p className="mb-2 text-gray-700">• Nishiki Market food walk</p>
              <p className="mb-2 text-gray-700">• Traditional kaiseki dinner experience</p>
              <p className="text-gray-700">• Sake tasting at local brewery</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 5: Fukuoka Ramen Experience</h3>
              <p className="mb-2 text-gray-700">• Flight to Fukuoka</p>
              <p className="mb-2 text-gray-700">• Hakata ramen tasting tour</p>
              <p className="mb-2 text-gray-700">• Visit to Canal City shopping complex</p>
              <p className="text-gray-700">• Yatai (food stall) dinner experience</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 6: Departure</h3>
              <p className="mb-2 text-gray-700">• Morning visit to local food market</p>
              <p className="mb-2 text-gray-700">• Farewell lunch featuring local specialties</p>
              <p className="text-gray-700">• Transfer to Fukuoka Airport for departure</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">What's Included</h2>
          
          <div className="grid max-w-4xl grid-cols-1 gap-8 mx-auto md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-semibold text-green-600">Included</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>5 nights accommodation in quality hotels</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All transportation between cities</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Professional English-speaking food guide</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All food experiences and tastings</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>15+ meals including special dining experiences</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="mb-4 text-xl font-semibold text-red-600">Not Included</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>International airfare</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Travel insurance</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Alcoholic beverages beyond included tastings</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Personal expenses and souvenirs</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Optional activities not specified in itinerary</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Ready for a Culinary Adventure?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Book your food tour today and taste your way through Japan's diverse culinary landscape.
          </p>
          <Link to="/book-now" className="inline-block px-8 py-3 mr-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Book Now
          </Link>
          <button className="px-8 py-3 text-lg font-semibold text-gray-800 border border-gray-800 rounded-lg hover:bg-gray-800 hover:text-white">
            Contact Us for Questions
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodTourDetails;