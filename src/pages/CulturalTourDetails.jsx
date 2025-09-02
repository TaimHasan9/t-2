// src/pages/CulturalTourDetails.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const CulturalTourDetails = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Cultural Tour Package</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Immerse yourself in Japan's rich cultural heritage with visits to ancient temples, traditional crafts, and historical sites.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Cultural Tour" className="object-cover w-full rounded-lg h-96" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <img src="https://images.unsplash.com/photo-1598550476439-6847785b80c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Temple visit" className="object-cover w-full h-48 rounded-lg" />
                <img src="https://images.unsplash.com/photo-1582058091505-6b8c3a6c9a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Traditional experience" className="object-cover w-full h-48 rounded-lg" />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Tour Overview</h2>
              <p className="mb-6 text-gray-700">
                Our Cultural Tour Package offers a deep dive into Japan's rich history and traditions. Visit ancient temples, participate in traditional tea ceremonies, and explore historical sites that tell the story of Japan's fascinating past.
              </p>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Tour Highlights</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Guided tour of Kyoto's historic temples including Kinkaku-ji and Fushimi Inari</li>
                  <li>Authentic tea ceremony experience with a tea master</li>
                  <li>Visit to ancient castles and UNESCO World Heritage sites</li>
                  <li>Cultural workshops (calligraphy, pottery, or flower arranging)</li>
                  <li>Traditional Japanese cuisine tasting with kaiseki dinner</li>
                  <li>Kimono wearing experience in historic districts</li>
                  <li>Evening walk through Gion, Kyoto's famous geisha district</li>
                </ul>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                  <p className="text-gray-700">5 days / 4 nights</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Group Size</h3>
                  <p className="text-gray-700">Max 8 people (private tours available)</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Difficulty</h3>
                  <p className="text-gray-700">Easy (suitable for all ages)</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Price</h3>
                  <p className="text-2xl font-bold text-red-600">From ¥150,000 per person</p>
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
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 1: Arrival in Kyoto</h3>
              <p className="mb-2 text-gray-700">• Arrive at Kansai International Airport</p>
              <p className="mb-2 text-gray-700">• Private transfer to your traditional ryokan</p>
              <p className="mb-2 text-gray-700">• Welcome dinner featuring kaiseki cuisine</p>
              <p className="text-gray-700">• Orientation session with your guide</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 2: Temple Exploration</h3>
              <p className="mb-2 text-gray-700">• Morning visit to Kinkaku-ji (Golden Pavilion)</p>
              <p className="mb-2 text-gray-700">• Ryoan-ji Temple and its famous rock garden</p>
              <p className="mb-2 text-gray-700">• Afternoon tea ceremony experience</p>
              <p className="text-gray-700">• Evening free to explore Pontocho Alley</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 3: Cultural Immersion</h3>
              <p className="mb-2 text-gray-700">• Fushimi Inari Shrine with its thousands of torii gates</p>
              <p className="mb-2 text-gray-700">• Calligraphy or pottery workshop</p>
              <p className="mb-2 text-gray-700">• Kimono wearing experience in Higashiyama district</p>
              <p className="text-gray-700">• Traditional performance show in the evening</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 4: Nara Day Trip</h3>
              <p className="mb-2 text-gray-700">• Day trip to Nara to visit Todai-ji Temple</p>
              <p className="mb-2 text-gray-700">• See the Great Buddha and friendly deer in Nara Park</p>
              <p className="mb-2 text-gray-700">• Visit Kasuga Taisha Shrine</p>
              <p className="text-gray-700">• Return to Kyoto for farewell dinner</p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Day 5: Departure</h3>
              <p className="mb-2 text-gray-700">• Last-minute souvenir shopping</p>
              <p className="mb-2 text-gray-700">• Private transfer to airport</p>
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
                  <span>4 nights accommodation in traditional ryokan</span>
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
                  <span>Professional English-speaking guide</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All entrance fees to temples and attractions</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>All cultural experiences and workshops</span>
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
                  <span>Personal expenses and souvenirs</span>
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
                  <span>Meals not specified in itinerary</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Ready to Experience Japan's Culture?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Book your cultural tour today and embark on a journey through Japan's rich heritage and traditions.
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

export default CulturalTourDetails;