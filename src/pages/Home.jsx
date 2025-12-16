import React from 'react';
import Header from '../components/Header';
import VideoHero from '../components/VideoHero';
import MeetingBanner from '../components/MeetingBanner';
import EventsCarousel from '../components/EventsCarousel';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      <Header />
      <VideoHero />
      <MeetingBanner />
      <EventsCarousel />
      <Footer />
    </PageTransition>
  );
};

export default Home;
