// src/pages/Events.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Cherry Blossom Festival',
      date: 'March - April 2025',
      location: 'Nationwide',
      description: 'Experience the beautiful sakura season with hanami parties and special events',
      image: 'https://www.expatsholidays.com/wp-content/uploads/2020/01/Cherry-Blossom-japan.jpg',
      link: '/event-details/cherry-blossom'
    },
    {
      id: 2,
      title: 'Gion Matsuri',
      date: 'July 1-31, 2025',
      location: 'Kyoto',
      description: 'Kyoto\'s most famous festival with magnificent floats and traditional ceremonies',
      image: 'https://www.advantour.com/img/japan/festivals/gion-matsuri2.jpg',
      link: '/event-details/gion-matsuri'
    },
    {
      id: 3,
      title: 'Takayama Festival',
      date: 'April 14-15, 2025',
      location: 'Takayama',
      description: 'Spring festival featuring ornate floats and traditional puppet shows',
      image: 'https://cdn.japan-forward.com/wp-content/uploads/2022/11/Jidai-Matsuri-Kyoto-ox_3_11zon-1024x768.jpg',
      link: '/event-details/takayama'
    },
    {
      id: 4,
      title: 'Nebuta Matsuri',
      date: 'August 2-7, 2025',
      location: 'Aomori',
      description: 'Spectacular parade of giant illuminated floats',
      image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/event-details/nebuta'
    },
    {
      id: 5,
      title: 'Jidai Matsuri',
      date: 'October 22, 2025',
      location: 'Kyoto',
      description: 'Festival of the Ages featuring historical costumes and parade',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      link: '/event-details/jidai'
    },
    {
      id: 6,
      title: 'Sapporo Snow Festival',
      date: 'February 4-11, 2025',
      location: 'Sapporo',
      description: 'World-famous winter festival with incredible ice and snow sculptures',
      image: 'https://travel.rakuten.com/contents/sites/contents/files/styles/max_1300x1300/public/2025-02/pixta_112645561_m.jpg?itok=MeA7c05V',
      link: '/event-details/sapporo-snow'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Events & Festivals</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Experience Japan's vibrant culture through its spectacular festivals and events throughout the year.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div key={event.id} className="overflow-hidden bg-white shadow-lg rounded-xl">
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
                  <Link to={event.link} className="inline-block px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700">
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
          <h2 className="mb-8 text-3xl font-bold">Plan Your Trip Around Japan's Festivals</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Many festivals require advance planning due to high demand for accommodations and special access. Contact us to secure your spot at these incredible events.
          </p>
          <Link to="/contact" className="inline-block px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Contact Us for Festival Packages
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Events;