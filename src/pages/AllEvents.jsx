// src/pages/AllEvents.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const AllEvents = () => {
  const events = [
    {
      id: 'cherry-blossom',
      title: 'Cherry Blossom Festival',
      date: 'March - April 2025',
      location: 'Nationwide',
      description: 'Experience the beautiful sakura season with hanami parties and special events throughout Japan.',
      image: 'https://images.unsplash.com/photo-1549056572-75914d6d7e1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gion-matsuri',
      title: 'Gion Matsuri',
      date: 'July 1-31, 2025',
      location: 'Kyoto',
      description: 'Kyoto\'s most famous festival with magnificent floats and traditional ceremonies dating back to 869 AD.',
      image: 'https://images.unsplash.com/photo-1593526613712-7b4b9a5d2c3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'takayama',
      title: 'Takayama Festival',
      date: 'April 14-15, 2025',
      location: 'Takayama',
      description: 'Spring festival featuring ornate floats and traditional puppet shows in the historic town of Takayama.',
      image: 'https://images.unsplash.com/photo-1579033387276-2271f7f1c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'nebuta',
      title: 'Nebuta Matsuri',
      date: 'August 2-7, 2025',
      location: 'Aomori',
      description: 'Spectacular parade of giant illuminated floats depicting historical and mythical figures.',
      image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'jidai',
      title: 'Jidai Matsuri',
      date: 'October 22, 2025',
      location: 'Kyoto',
      description: 'Festival of the Ages featuring historical costumes and parade from various periods of Japanese history.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'sapporo-snow',
      title: 'Sapporo Snow Festival',
      date: 'February 4-11, 2025',
      location: 'Sapporo',
      description: 'World-famous winter festival with incredible ice and snow sculptures attracting millions of visitors.',
      image: 'https://images.unsplash.com/photo-1579033387276-2271f7f1c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'aomori-neputa',
      title: 'Aomori Nebuta Festival',
      date: 'August 2-7, 2025',
      location: 'Aomori',
      description: 'Vibrant summer festival with large lantern floats and traditional dance performances.',
      image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kanda-matsuri',
      title: 'Kanda Matsuri',
      date: 'May 11-17, 2025',
      location: 'Tokyo',
      description: 'One of Tokyo\'s three great festivals with mikoshi processions and traditional performances.',
      image: 'https://images.unsplash.com/photo-1579033387276-2271f7f1c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'sanja-matsuri',
      title: 'Sanja Matsuri',
      date: 'May 17-19, 2025',
      location: 'Tokyo',
      description: 'Dynamic festival at Asakusa Shrine with mikoshi portable shrines and lively celebrations.',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">All Events & Festivals</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Discover Japan's vibrant culture through its spectacular festivals and events throughout the year.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="mb-12">
            <h2 className="mb-8 text-3xl font-bold text-center">Festivals by Season</h2>
            <div className="grid grid-cols-1 gap-4 text-center md:grid-cols-4">
              <div className="p-4 bg-red-100 rounded-lg">
                <h3 className="font-semibold text-red-700">Spring</h3>
                <p className="text-sm text-gray-600">March - May</p>
              </div>
              <div className="p-4 bg-green-100 rounded-lg">
                <h3 className="font-semibold text-green-700">Summer</h3>
                <p className="text-sm text-gray-600">June - August</p>
              </div>
              <div className="p-4 bg-orange-100 rounded-lg">
                <h3 className="font-semibold text-orange-700">Autumn</h3>
                <p className="text-sm text-gray-600">September - November</p>
              </div>
              <div className="p-4 bg-blue-100 rounded-lg">
                <h3 className="font-semibold text-blue-700">Winter</h3>
                <p className="text-sm text-gray-600">December - February</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="overflow-hidden transition-transform duration-300 bg-white shadow-lg rounded-xl hover:scale-105">
                <img src={event.image} alt={event.title} className="object-cover w-full h-48" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{event.title}</h3>
                  <div className="flex items-center mb-2 text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center mb-4 text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                  <p className="mb-4 text-gray-600">{event.description}</p>
                  <Link 
                    to={`/event-details/${event.id}`}
                    className="inline-block w-full px-4 py-2 text-center text-white bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Plan Your Festival Experience</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Many Japanese festivals require advance planning due to high demand for accommodations and special access. Our experts can help you create the perfect festival itinerary.
          </p>
          
          <div className="grid max-w-4xl grid-cols-1 gap-8 mx-auto md:grid-cols-2">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Festival Tour Packages</h3>
              <p className="mb-4 text-gray-700">
                We offer specialized tour packages that include festival access, accommodations, and expert guides to enhance your experience.
              </p>
              <Link to="/tours" className="font-semibold text-red-600 hover:text-red-700">
                View Festival Tours →
              </Link>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-4 text-xl font-semibold text-red-600">Custom Festival Itineraries</h3>
              <p className="mb-4 text-gray-700">
                Our travel experts can create personalized itineraries combining multiple festivals with cultural experiences.
              </p>
              <Link to="/custom-tours" className="font-semibold text-red-600 hover:text-red-700">
                Request Custom Tour →
              </Link>
            </div>
          </div>
          
          <div className="mt-12">
            <Link to="/contact" className="inline-block px-8 py-3 mr-4 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
              Contact Us for Festival Planning
            </Link>
            <Link to="/events" className="inline-block px-8 py-3 text-lg font-semibold text-gray-800 border border-gray-800 rounded-lg hover:bg-gray-800 hover:text-white">
              Back to Featured Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllEvents;