// src/pages/EventDetails.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const EventDetails = () => {
  const { eventId } = useParams();
  
  const events = {
    'cherry-blossom': {
      title: 'Cherry Blossom Festival',
      date: 'March - April 2025',
      location: 'Nationwide',
      image: 'https://www.expatsholidays.com/wp-content/uploads/2020/01/Cherry-Blossom-japan.jpg',
      description: 'The Cherry Blossom Festival, known as Hanami in Japan, is a celebration of the beautiful sakura (cherry blossom) season. This annual event attracts visitors from around the world to witness the breathtaking pink and white blossoms that blanket the country.',
      details: 'During the festival, parks and temples across Japan become gathering places for hanami (flower viewing) parties. People enjoy picnics under the blooming trees, often with special festival foods and drinks. The best viewing spots include Tokyo\'s Ueno Park, Kyoto\'s Maruyama Park, and Osaka Castle Park.',
      highlights: [
        'Hanami picnics under cherry trees',
        'Evening illuminations at many locations',
        'Special festival foods and drinks',
        'Traditional performances and music',
        'Boat rides on blossom-lined rivers'
      ],
      bestViewing: 'Late March to early April (varies by region)',
      recommended: '3-5 days to explore multiple locations'
    },
    'gion-matsuri': {
      title: 'Gion Matsuri',
      date: 'July 1-31, 2025',
      location: 'Kyoto',
      image: 'https://www.advantour.com/img/japan/festivals/gion-matsuri2.jpg',
      description: 'Gion Matsuri is Kyoto\'s most famous festival and one of Japan\'s most celebrated annual events. Dating back to 869 AD, this month-long festival features magnificent floats, traditional ceremonies, and vibrant street celebrations.',
      details: 'The highlight of Gion Matsuri is the Yamaboko Junko parade on July 17th, featuring elaborate floats up to 25 meters tall. The festival also includes traditional music performances, street food stalls, and evening celebrations in the Gion district.',
      highlights: [
        'Yamaboko Junko parade on July 17th',
        'Yoiyama evenings with traditional performances',
        'Street food stalls throughout Kyoto',
        'Traditional music and dance performances',
        'Evening festivities in Gion district'
      ],
      bestViewing: 'July 14-17 for main events',
      recommended: '2-3 days to experience fully'
    },
    'jidai': {
      title: 'Jidai Matsuri',
      date: 'October 22, 2025',
      location: 'Kyoto',
      image: 'https://cdn.japan-forward.com/wp-content/uploads/2022/11/Jidai-Matsuri-Kyoto-ox_3_11zon-1024x768.jpg',
      description: 'The Festival of Ages (Jidai Matsuri) features historical costumes and parade from various periods of Japanese history, celebrating Kyoto\'s rich cultural heritage.',
      details: 'This festival showcases costumes from different historical periods, with participants dressed as famous historical figures. The parade route goes from the Imperial Palace to Heian Shrine, covering much of central Kyoto.',
      highlights: [
        'Historical costume parade',
        'Reenactments of famous historical events',
        'Traditional music and performances',
        'Cultural exhibitions',
        'Special shrine ceremonies'
      ],
      bestViewing: 'October 22 (main parade day)',
      recommended: '1 day for the main event'
    }
  };

  const eventData = events[eventId] || events['cherry-blossom'];

  return (
    <div className="pt-20">
      <div className="py-20 text-white bg-gray-900">
        <div className="container px-4 mx-auto text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl">{eventData.title}</h1>
          <p className="max-w-3xl mx-auto text-xl">
            {eventData.description}
          </p>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img src={eventData.image} alt={eventData.title} className="object-cover w-full rounded-lg h-96" />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold">Event Details</h2>
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Date</h3>
                <p className="text-gray-700">{eventData.date}</p>
              </div>
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Location</h3>
                <p className="text-gray-700">{eventData.location}</p>
              </div>
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Description</h3>
                <p className="text-gray-700">{eventData.details}</p>
              </div>
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Best Viewing Times</h3>
                <p className="text-gray-700">{eventData.bestViewing}</p>
              </div>
              <div className="mb-6">
                <h3 className="mb-2 text-xl font-semibold">Recommended Duration</h3>
                <p className="text-gray-700">{eventData.recommended}</p>
              </div>
              <Link to="/book-now" className="inline-block px-8 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
                Book Event Tour
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">Event Highlights</h2>
          <div className="grid max-w-4xl grid-cols-1 gap-8 mx-auto md:grid-cols-2">
            {eventData.highlights.map((highlight, index) => (
              <div key={index} className="p-6 bg-white rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="p-2 mr-4 bg-red-100 rounded-full">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-lg font-medium">{highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold">Plan Your Festival Experience</h2>
          <p className="max-w-3xl mx-auto mb-8 text-xl">
            Our specialized festival tours include expert guides, premium viewing locations, and cultural context to enhance your experience.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/book-now" className="px-8 py-3 text-lg font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700">
              Book Festival Tour
            </Link>
            <Link to="/contact" className="px-8 py-3 text-lg font-semibold text-gray-800 border border-gray-800 rounded-lg hover:bg-gray-800 hover:text-white">
              Contact for Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;