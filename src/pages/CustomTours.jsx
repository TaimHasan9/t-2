import React, { useState } from 'react';

const CustomTours = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    travelDates: '',
    duration: '',
    interests: '',
    budget: '',
    specialRequests: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your custom tour request! We will contact you shortly.');
  };

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">Custom Tours</h1>
          <p className="max-w-3xl mx-auto text-xl">
            Create your perfect Japan itinerary with our expert travel designers. Tell us your dreams, and we'll make them a reality.
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="p-8 bg-white shadow-md rounded-xl">
              <h2 className="mb-6 text-2xl font-bold">Design Your Dream Japan Tour</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-gray-700">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-700">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-gray-700">Travel Dates</label>
                    <input
                      type="date"
                      name="travelDates"
                      value={formData.travelDates}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-700">Duration (Days)</label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select duration</option>
                      <option value="3-5">3-5 days</option>
                      <option value="6-8">6-8 days</option>
                      <option value="9-12">9-12 days</option>
                      <option value="13+">13+ days</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-gray-700">Interests & Activities *</label>
                  <textarea
                    name="interests"
                    value={formData.interests}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    rows="3"
                    placeholder="What are you interested in? (e.g., culture, food, nature, history, shopping)"
                    required
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-gray-700">Budget Range (per person)</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select budget range</option>
                      <option value="100000-200000">¥100,000 - ¥200,000</option>
                      <option value="200000-300000">¥200,000 - ¥300,000</option>
                      <option value="300000-500000">¥300,000 - ¥500,000</option>
                      <option value="500000+">¥500,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-700">Number of Travelers</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg">
                      <option>1 person</option>
                      <option>2 people</option>
                      <option>3-4 people</option>
                      <option>5-6 people</option>
                      <option>7+ people</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-gray-700">Special Requests</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    rows="3"
                    placeholder="Any special requirements or requests? (dietary restrictions, accessibility needs, etc.)"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700"
                >
                  Submit Custom Tour Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Why Choose Our Custom Tours?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Personalized Itineraries</h3>
              <p className="text-gray-600">Every detail tailored to your preferences, interests, and travel style.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 2 0 012 2v6a2 2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 2 0 002-2V6a2 2 2 0 00-2-2H5a2 2 2 0 00-2 2v6a2 2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Expert Local Knowledge</h3>
              <p className="text-gray-600">Our Japan experts have insider knowledge to create unique experiences.</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">24/7 Support</h3>
              <p className="text-gray-600">Assistance throughout your journey from our dedicated team.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomTours;