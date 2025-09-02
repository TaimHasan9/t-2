// src/pages/NatureTourDetails.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const NatureTourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Nature & Adventure Tour</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Explore Japan's breathtaking natural landscapes, from majestic mountains to pristine coastlines.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src="https://images.unsplash.com/photo-1582058091505-6b8c3a6c9a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Nature Tour" className="object-cover w-full rounded-lg h-96" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Mount Fuji" className="object-cover w-full h-48 rounded-lg" />
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Japanese Alps" className="object-cover w-full h-48 rounded-lg" />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Tour Overview</h2>
              <p className="mb-6 text-gray-700">
                Our Nature & Adventure Tour takes you to Japan's most spectacular natural wonders. From hiking majestic mountains to relaxing in natural hot springs, experience the serene beauty of Japan's countryside.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Tour Highlights</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Hiking in the Japanese Alps in Nagano</li>
                  <li>Visit to Mount Fuji's 5th station</li>
                  <li>Hot spring (onsen) experiences in Hakone</li>
                  <li>Exploring ancient forests and waterfalls</li>
                  <li>Coastal walks and island hopping in Okinawa</li>
                  <li>Wildlife spotting in national parks</li>
                  <li>Traditional ryokan stays with mountain views</li>
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                  <p className="text-gray-700">8 days / 7 nights</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Group Size</h3>
                  <p className="text-gray-700">Max 12 people</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Difficulty</h3>
                  <p className="text-gray-700">Moderate (some hiking experience recommended)</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Price</h3>
                  <p className="text-2xl font-bold text-red-600">From ¥220,000 per person</p>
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
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 1: Tokyo Arrival</h3>
              <p className="mb-2 text-gray-700">• Arrival at Narita/Haneda Airport</p>
              <p className="mb-2 text-gray-700">• Transfer to hotel in Tokyo</p>
              <p className="mb-2 text-gray-700">• Orientation meeting with guide</p>
              <p className="text-gray-700">• Welcome dinner with local specialties</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 2: Mount Fuji & Hakone</h3>
              <p className="mb-2 text-gray-700">• Travel to Mount Fuji 5th station</p>
              <p className="mb-2 text-gray-700">• Lake Ashi cruise with views of Fuji</p>
              <p className="mb-2 text-gray-700">• Hakone ropeway and volcanic valley</p>
              <p className="text-gray-700">• Onsen experience at ryokan accommodation</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 3: Japanese Alps</h3>
              <p className="mb-2 text-gray-700">• Travel to Nagano prefecture</p>
              <p className="mb-2 text-gray-700">• Hike in Kamikochi Valley</p>
              <p className="mb-2 text-gray-700">• Explore Hotaka mountain range</p>
              <p className="text-gray-700">• Traditional dinner at mountain lodge</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 4: Tateyama Kurobe Alpine Route</h3>
              <p className="mb-2 text-gray-700">• Experience the Tateyama Kurobe Alpine Route</p>
              <p className="mb-2 text-gray-700">• See the Snow Walls (seasonal)</p>
              <p className="mb-2 text-gray-700">• Visit Kurobe Dam</p>
              <p className="text-gray-700">• Overnight in traditional mountain hotel</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 5: Shirakawa-go & Takayama</h3>
              <p className="mb-2 text-gray-700">• Visit UNESCO World Heritage Shirakawa-go village</p>
              <p className="mb-2 text-gray-700">• Explore traditional gassho-zukuri farmhouses</p>
              <p className="mb-2 text-gray-700">• Travel to Takayama</p>
              <p className="text-gray-700">• Visit Takayama old town and morning markets</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 6: Nakasendo Trail</h3>
              <p className="mb-2 text-gray-700">• Hike a section of the ancient Nakasendo trail</p>
              <p className="mb-2 text-gray-700">• Visit preserved post towns Magome and Tsumago</p>
              <p className="mb-2 text-gray-700">• Experience traditional Japanese countryside</p>
              <p className="text-gray-700">• Overnight in ryokan with natural hot springs</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 7: Izu Peninsula Coastline</h3>
              <p className="mb-2 text-gray-700">• Travel to Izu Peninsula</p>
              <p className="mb-2 text-gray-700">• Coastal walk along Jogasaki Coast</p>
              <p className="mb-2 text-gray-700">• Visit Kawazu Seven Waterfalls</p>
              <p className="text-gray-700">• Farewell dinner with fresh seafood</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 8: Departure</h3>
              <p className="mb-2 text-gray-700">• Morning visit to local market</p>
              <p className="mb-2 text-gray-700">• Transfer to Tokyo airports</p>
              <p className="text-gray-700">• Departure with unforgettable memories</p>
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
                  <span>7 nights accommodation (ryokans and hotels)</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All transportation during the tour</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Professional English-speaking nature guide</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All entrance fees to parks and attractions</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All meals featuring local and seasonal ingredients</span>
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
                  <span>Alcoholic beverages</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Personal hiking equipment</span>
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
          <h2 className="mb-8 text-3xl font-bold">Ready for Your Nature Adventure?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Book your nature tour today and discover the breathtaking natural beauty of Japan.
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

export default NatureTourDetails;