// src/components/FAQ.jsx
import React, { useState } from 'react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'How far in advance should I book my tour?',
      answer: 'We recommend booking at least 3-6 months in advance, especially for peak seasons like cherry blossom season (March-April) and autumn foliage season (October-November). For luxury experiences and special accommodations, even earlier booking is advised.'
    },
    {
      question: 'Can I customize my itinerary?',
      answer: 'Absolutely! All our tours can be fully customized to match your interests, preferences, and schedule. Our travel experts will work with you to create the perfect itinerary for your dream Japan trip.'
    },
    {
      question: 'What is included in the tour price?',
      answer: 'Our tour packages typically include accommodation, transportation between destinations, guided tours, and some meals. Specific inclusions vary by package, and all details will be clearly outlined in your personalized itinerary.'
    },
    {
      question: 'Do you offer tours for solo travelers?',
      answer: 'Yes, we cater to solo travelers, couples, families, and groups of all sizes. We can create personalized experiences that suit your travel style and preferences.'
    },
    {
      question: 'What safety measures do you have in place?',
      answer: 'We prioritize your safety with vetted accommodations, experienced guides, 24/7 support during your trip, and comprehensive travel insurance options. We also stay updated on all travel advisories and local regulations.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="py-4 border-b border-gray-200">
              <button
                className="flex items-center justify-between w-full py-2 text-lg font-semibold text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${activeIndex === index ? 'transform rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="py-4 text-gray-700">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;