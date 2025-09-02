// src/pages/LuxuryExperienceDetails.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const LuxuryExperienceDetails = () => {
  const { experienceId } = useParams();
  
  const experiences = {
    'geisha-dinner': {
      title: 'Exclusive Geisha Dinner',
      description: 'Private dinner with Geisha performance in an exclusive Kyoto setting',
      price: 'From $600 per person',
      image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      details: 'Experience an evening of traditional Japanese entertainment with a private Geisha dinner in Kyoto. This exclusive experience includes a multi-course kaiseki meal, performances of traditional dance and music, and the opportunity to interact with Geiko and Maiko in an intimate setting.',
      duration: '3 hours',
      location: 'Kyoto',
      capacity: '2-6 guests',
      includes: [
        'Private Geisha performance',
        'Multi-course kaiseki dinner',
        'Traditional music and dance',
        'Sake tasting',
        'Cultural explanation in English'
      ]
    },
    'private-sake-tasting': {
      title: 'Private Sake Tasting',
      description: 'Curated sake tasting with master brewer at exclusive locations',
      price: 'From $800 per person',
      image: 'https://travel-buddies.com/wp-content/uploads/2024/10/private-tea-ceremony-experience-in-hiroshima.jpg',
      details: 'Discover the art of sake with a private tasting session led by a master brewer. Visit exclusive sake breweries and learn about the brewing process while sampling premium varieties not available to the general public.',
      duration: '2 hours',
      location: 'Tokyo or Kyoto',
      capacity: '2-8 guests',
      includes: [
        'Master brewer guidance',
        'Premium sake tasting',
        'Brewery tour',
        'Food pairings',
        'Sake tasting notes'
      ]
    },
    'luxury-ryokan': {
      title: 'Luxury Ryokan Stay',
      description: 'Premium ryokan experience with private onsen and kaiseki meals',
      price: 'From $300,000 per night',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      details: 'Indulge in the ultimate Japanese hospitality with a stay at an exclusive luxury ryokan. Enjoy private hot spring baths, exquisite kaiseki meals prepared with seasonal ingredients, and impeccable service in a serene traditional setting.',
      duration: '1-3 nights',
      location: 'Hakone, Kyoto, or Kanazawa',
      capacity: '2 guests per room',
      includes: [
        'Luxury accommodation',
        'Private open-air onsen',
        'Multi-course kaiseki dinner',
        'Traditional breakfast',
        'Yukata robe and amenities'
      ]
    }
  };

  const experienceData = experiences[experienceId] || experiences['geisha-dinner'];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{experienceData.title}</h1>
          <p className="max-w-3xl mx-auto text-xl">
            {experienceData.description}
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src={experienceData.image} alt={experienceData.title} className="object-cover w-full rounded-lg h-96" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <img src="https://images.unsplash.com/photo-1598520106830-8c45c2035460?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Luxury experience" className="object-cover w-full h-48 rounded-lg" />
                <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Fine dining" className="object-cover w-full h-48 rounded-lg" />
              </div>
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Experience Details</h2>
              <p className="mb-6 text-gray-700">{experienceData.details}</p>
              
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Duration</h3>
                  <p className="text-gray-700">{experienceData.duration}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Location</h3>
                  <p className="text-gray-700">{experienceData.location}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Capacity</h3>
                  <p className="text-gray-700">{experienceData.capacity}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Price</h3>
                  <p className="text-2xl font-bold text-red-600">{experienceData.price}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">What's Included</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  {experienceData.includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
              
              <Link to="/book-now" className="inline-block px-8 py-3 mr-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
                Book This Experience
              </Link>
              <button className="px-8 py-3 text-lg font-semibold text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white">
                Request More Information
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Why Choose This Experience?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Exclusive Access</h3>
              <p className="text-gray-600">Access to venues and experiences not available to the general public</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Personalized Service</h3>
              <p className="text-gray-600">Dedicated staff and personalized attention throughout your experience</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Luxury Amenities</h3>
              <p className="text-gray-600">Premium amenities and highest quality services</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Booking Information</h2>
          <div className="max-w-3xl p-8 mx-auto bg-gray-100 rounded-lg">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-4 text-xl font-semibold">Reservation Process</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>Advance booking required (minimum 30 days)</li>
                  <li>50% deposit to confirm reservation</li>
                  <li>Balance due 14 days before experience</li>
                  <li>24-hour confirmation after booking</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 text-xl font-semibold">Cancellation Policy</h3>
                <ul className="space-y-2 text-gray-700 list-disc list-inside">
                  <li>30+ days: Full refund</li>
                  <li>15-29 days: 50% refund</li>
                  <li>8-14 days: 25% refund</li>
                  <li>0-7 days: No refund</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 text-center">
              <p className="mb-4 text-gray-600">For special requests or larger groups, please contact us directly</p>
              <Link to="/contact" className="font-semibold text-red-600 hover:text-red-700">
                Contact Our Concierge Team →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Ready to Book Your Luxury Experience?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Reserve your exclusive Japanese experience today and create memories that will last a lifetime.
          </p>
          <Link to="/book-now" className="inline-block px-8 py-3 mr-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Book Now
          </Link>
          <Link to="/luxury-experiences" className="inline-block px-8 py-3 text-lg font-semibold text-gray-800 border border-gray-800 rounded-lg hover:bg-gray-800 hover:text-white">
            View Other Luxury Experiences
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LuxuryExperienceDetails;