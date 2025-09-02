// src/components/Testimonials.jsx
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Can S',
      date: 'May 2024',
      review: 'Worked with JPT on two recent trips in Japan and it far exceeded my expectations. All of the staff were amazing. They know Japan inside out. If you give them a general direction or sense of what you like to do or want to go, they\'ll be able to find the right destinations, accommodations, and tours.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 2,
      name: 'Pennie L',
      date: 'Sep 2023',
      review: 'Highly recommend JPT for your next adventure to Japan. All the stress was removed from my planning thanks to Nanami and his team. They took the time and care to understand our needs and interests and worked diligently to create the perfect itinerary.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 3,
      name: 'Michael T',
      date: 'Mar 2024',
      review: 'Exceptional service from start to finish. Our customized tour was perfectly tailored to our interests, and the guides were knowledgeable and friendly. We will definitely be using JPT again for our next Japan trip.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Hear from Our Happy Clients</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="p-6 bg-white shadow-md rounded-xl">
              <div className="flex items-center mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 mr-4 rounded-full" />
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <p className="italic text-gray-700">"{testimonial.review}"</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button className="px-6 py-2 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            SEE MORE REVIEWS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;