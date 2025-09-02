// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import SearchFilter from '../components/SearchFilter';
import Promotions from '../components/Promotions';
import SeasonalTrips from '../components/SeasonalTrips';
import Destinations from '../components/Destinations';
import StayOptions from '../components/StayOptions';
import LuxuryExperience from '../components/LuxuryExperience';
import CustomizedTrip from '../components/CustomizedTrip';
import TourPackages from '../components/TourPackages';
import LearnPackages from '../components/LearnPackages';
import EventsSection from '../components/EventsSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Partners from '../components/Partners';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div>
      <Hero />
      <SearchFilter />
      <Promotions />
      <SeasonalTrips />
      <Destinations />
      <StayOptions />
      <LuxuryExperience />
      <CustomizedTrip />
      <TourPackages />
      <LearnPackages />
      <EventsSection />
      <Testimonials />
      <FAQ />
      <Partners />
      <Newsletter />
    </div>
  );
};

// এই লাইনটি যোগ করুন
export default Home;