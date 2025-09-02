// src/pages/LuxuryExperiences.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const LuxuryExperiences = () => {
  const experiences = [
    {
      id: 'geisha-dinner',
      title: 'Exclusive Geisha Dinner',
      description: 'Private dinner with Geisha performance in an exclusive Kyoto setting',
      price: 'From $150,000 per person',
      image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'private-sake-tasting',
      title: 'Private Sake Tasting',
      description: 'Curated sake tasting with master brewer at exclusive locations',
      price: 'From $80,000 per person',
      image: 'https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/12/da/4a/a9.jpg'
    },
    {
      id: 'luxury-ryokan',
      title: 'Luxury Ryokan Stay',
      description: 'Premium ryokan experience with private onsen and kaiseki meals',
      price: 'From $300,000 per night',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'helicopter-tour',
      title: 'Helicopter Tour',
      description: 'Scenic helicopter tour over Mount Fuji and surrounding areas',
      price: 'From $500,000 per group',
      image: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'private-tea-ceremony',
      title: 'Private Tea Ceremony',
      description: 'Exclusive tea ceremony with tea master in traditional setting',
      price: 'From $60,000 per person',
      image: 'https://travel-buddies.com/wp-content/uploads/2024/10/private-tea-ceremony-experience-in-hiroshima.jpg'
    },
    {
      id: 'gourmet-food-tour',
      title: 'Gourmet Food Tour',
      description: 'Private culinary journey with Michelin-starred chefs',
      price: 'From $200,000 per person',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Luxury Experiences</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Indulge in exclusive, once-in-a-lifetime experiences crafted for discerning travelers seeking the extraordinary in Japan.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience) => (
              <div key={experience.id} className="overflow-hidden transition-transform duration-300 bg-white shadow-lg rounded-xl hover:scale-105">
                <img src={experience.image} alt={experience.title} className="object-cover w-full h-56" />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{experience.title}</h3>
                  <p className="mb-4 text-gray-600">{experience.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-red-600">{experience.price}</span>
                  </div>
                  <Link 
                    to={`/luxury-experience/${experience.id}`}
                    className="inline-block w-full px-4 py-2 text-center text-white bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-100">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Bespoke Luxury Experiences</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Our concierge team can create completely customized luxury experiences tailored to your specific desires and preferences.
          </p>
          <div className="max-w-2xl p-8 mx-auto bg-white shadow-md rounded-xl">
            <form className="space-y-4">
              <div>
                <label className="block mb-2 text-left text-gray-700">Your Interests</label>
                <textarea className="w-full p-3 border border-gray-300 rounded-lg" rows="3" placeholder="Tell us about your interests and preferences..."></textarea>
              </div>
              <div>
                <label className="block mb-2 text-left text-gray-700">Budget Range</label>
                <select className="w-full p-3 border border-gray-300 rounded-lg">
                  <option>Select budget range</option>
                  <option>¥100,000 - ¥300,000</option>
                  <option>¥300,000 - ¥500,000</option>
                  <option>¥500,000 - ¥1,000,000</option>
                  <option>¥1,000,000+</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 text-left text-gray-700">Travel Dates</label>
                <input type="date" className="w-full p-3 border border-gray-300 rounded-lg" />
              </div>
              <Link to="/contact" className="inline-block w-full px-8 py-3 font-semibold text-center text-white bg-red-600 rounded-lg hover:bg-red-700">
                Request Custom Experience
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryExperiences;