// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tours from './pages/Tours';
import TourDetails from './pages/TourDetails';
import CulturalTourDetails from './pages/CulturalTourDetails';
import FoodTourDetails from './pages/FoodTourDetails';
import NatureTourDetails from './pages/NatureTourDetails';
import PopCultureTourDetails from './pages/PopCultureTourDetails';
import WellnessTourDetails from './pages/WellnessTourDetails';
import SeasonalTourDetails from './pages/SeasonalTourDetails';
import LuxuryExperiences from './pages/LuxuryExperiences';
import LuxuryExperienceDetails from './pages/LuxuryExperienceDetails';
import CustomTours from './pages/CustomTours';
import Accommodation from './pages/Accommodation';
import AccommodationTypes from './pages/AccommodationTypes';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import AllEvents from './pages/AllEvents';
import SpecialPromotions from './pages/SpecialPromotions';
import SeasonalOffers from './pages/SeasonalOffers';
import DestinationDetails from './pages/DestinationDetails';
import BookNow from './pages/BookNow';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="App">
        <TopBar />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tour-details" element={<TourDetails />} />
          <Route path="/cultural-tour-details" element={<CulturalTourDetails />} />
          <Route path="/food-tour-details" element={<FoodTourDetails />} />
          <Route path="/nature-tour-details" element={<NatureTourDetails />} />
          <Route path="/popculture-tour-details" element={<PopCultureTourDetails />} />
          <Route path="/wellness-tour-details" element={<WellnessTourDetails />} />
          <Route path="/seasonal-tour-details" element={<SeasonalTourDetails />} />
          <Route path="/luxury-experiences" element={<LuxuryExperiences />} />
          <Route path="/luxury-experience/:experienceId" element={<LuxuryExperienceDetails />} />
          <Route path="/custom-tours" element={<CustomTours />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/accommodation-types" element={<AccommodationTypes />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event-details/:eventId" element={<EventDetails />} />
          <Route path="/all-events" element={<AllEvents />} />
          <Route path="/special-promotions" element={<SpecialPromotions />} />
          <Route path="/seasonal-offers" element={<SeasonalOffers />} />
          <Route path="/destination/:destination" element={<DestinationDetails />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;