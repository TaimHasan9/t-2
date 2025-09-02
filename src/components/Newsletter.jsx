// src/components/Newsletter.jsx
import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed with email:', email);
    setEmail('');
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <section className="py-16 text-white bg-gradient-to-r from-red-600 to-red-800">
      <div className="container px-4 mx-auto text-center">
        <h2 className="mb-4 text-3xl font-bold">Stay Updated</h2>
        <p className="max-w-2xl mx-auto mb-8 text-xl">
          Subscribe to our newsletter for the latest travel updates, exclusive offers, and insider tips for your Japan adventure.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col max-w-md gap-4 mx-auto sm:flex-row">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-grow px-4 py-3 text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="px-6 py-3 font-semibold text-red-600 transition-colors bg-white rounded-lg hover:bg-gray-100"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;