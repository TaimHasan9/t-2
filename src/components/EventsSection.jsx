// src/components/EventsSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const EventsSection = () => {
  const events = [
    {
      id: 1,
      title: 'Pohela Boishakh',
      date: 'Oct 22, 2025',
      image: 'https://www.deshghuri.com/wp-content/uploads/2023/05/Bagali-New-Year-Polhela-Boishak.jpg',
      link: '/event-details/jidai'
    },
    {
      id: 2,
      title: 'Eid ul fitr',
      date: 'Sep 13-16, 2025',
      image: 'https://www.seema.com/wp-content/uploads/2022/03/Eid-Al-Fitr.jpg',
      link: '/event-details/fujisaki'
    },
    {
      id: 3,
      title: 'Durga puja',
      date: 'Mar 27 - Apr 7, 2025',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_8bzaSODugM7kyz_-QA6JY7dCLq51bqPhvg&s',
      link: '/event-details/cherry-blossom'
    },
    {
      id: 4,
      title: 'Pitha Festivals',
      date: 'Jul 1-31, 2025',
      image: 'https://today.thefinancialexpress.com.bd/public/uploads/2b7.jpg',
      link: '/event-details/gion-matsuri'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Events & Festivals</h2>
        <div className="flex pb-6 space-x-6 overflow-x-auto scrollbar-hide">
          {events.map((event) => (
            <div key={event.id} className="min-w-[280px] bg-white rounded-xl shadow-md overflow-hidden">
              <img src={event.image} alt={event.title} className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{event.title}</h3>
                <p className="text-gray-600">{event.date}</p>
                <Link to={event.link} className="inline-block mt-4 font-semibold text-red-600 hover:text-red-700">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/all-events" className="inline-block px-6 py-2 font-semibold text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-600 hover:text-white">
            VIEW ALL EVENTS
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;