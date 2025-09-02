import React from 'react';

const About = () => {
  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">About  Private Tour</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Your trusted partner for creating unforgettable journeys through  since 1990.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-3xl font-bold text-center">Our Story</h2>
            <div className="mx-auto prose prose-lg">
              <p className="mb-6 text-gray-700">
                Founded in 1990,  Private Tour began with a simple mission: to provide travelers with authentic, personalized experiences that go beyond the typical tourist attractions. Our founders, seasoned travelers and  enthusiasts, recognized the need for a service that could bridge the gap between international visitors and the deep, rich culture of .
              </p>
              <p className="mb-6 text-gray-700">
                Over the years, we've grown from a small team of local guides to a comprehensive travel service with partnerships across . What sets us apart is our commitment to creating journeys that are not just trips, but transformative experiences. We believe that travel should be personal, meaningful, and unforgettable.
              </p>
              <p className="mb-6 text-gray-700">
                Today, we're proud to be one of  leading private tour operators, serving thousands of travelers from around the world each year. Our team includes multilingual guides, travel experts, and local specialists who are passionate about sharing the best of  with our guests.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Our Values</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Passion</h3>
              <p className="text-gray-600">We are deeply passionate about Japan and sharing its beauty with the world.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Excellence</h3>
              <p className="text-gray-600">We strive for excellence in every detail of your journey.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Personalization</h3>
              <p className="text-gray-600">We believe every journey should be as unique as the traveler.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Our Team</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Team Member" className="object-cover w-32 h-32 mx-auto mb-4 rounded-full" />
              <h3 className="text-xl font-semibold">Yuki Tanaka</h3>
              <p className="text-red-600">Founder & CEO</p>
              <p className="mt-2 text-gray-600">With over 15 years in the travel industry, Yuki's vision drives our company.</p>
            </div>
            <div className="text-center">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Team Member" className="object-cover w-32 h-32 mx-auto mb-4 rounded-full" />
              <h3 className="text-xl font-semibold">Kenji Sato</h3>
              <p className="text-red-600">Head of Operations</p>
              <p className="mt-2 text-gray-600">Kenji ensures every aspect of your journey runs smoothly and perfectly.</p>
            </div>
            <div className="text-center">
              <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Team Member" className="object-cover w-32 h-32 mx-auto mb-4 rounded-full" />
              <h3 className="text-xl font-semibold">Maria Chen</h3>
              <p className="text-red-600">Travel Designer</p>
              <p className="mt-2 text-gray-600">Maria creates bespoke itineraries that capture the essence of each traveler's dreams.</p>
            </div>
            <div className="text-center">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Team Member" className="object-cover w-32 h-32 mx-auto mb-4 rounded-full" />
              <h3 className="text-xl font-semibold">Takashi Yamamoto</h3>
              <p className="text-red-600">Head Guide</p>
              <p className="mt-2 text-gray-600">Takashi's extensive knowledge of Japanese history and culture enriches every tour.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Ready to Experience Japan?</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Let us create your perfect journey through this incredible country.
          </p>
          <button className="px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
            Start Planning Your Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;