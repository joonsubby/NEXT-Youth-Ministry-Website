import React from 'react';
import EventCard from './EventCard';
import '../styles/EventsCarousel.css';

const EventsCarousel = () => {
  const events = [
    {
      image: '/Fnl poster.png',
      date: 'Friday, October 24th, 2025',
      title: 'Pumpkin Carving FNL',
      location: 'Building 2 | 7:00 PM'
    },
    {
      image: '/Red and White Modern Merry Christmas Presentation (1).JPEG.png',
      date: 'Saturday, December 13th, 2025',
      title: 'Christmas Banquet',
      location: '3727 240th St SE | 5:00 PM'
    },
    {
      image: '/FRIDAY NIGHT LIVE.png',
      date: 'Friday, November 14th, 2025',
      title: 'Operation Christmas Child FNL',
      location: 'Building 2 | 7:00 PM'
    }
  ];

  // Duplicate events for infinite scroll effect
  const duplicatedEvents = [...events, ...events];

  return (
    <section className="events-carousel-section">
      <div className="events-carousel-header">
        <h2>Upcoming Events</h2>
      </div>
      <div className="carousel-container">
        <div className="carousel-track">
          {duplicatedEvents.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsCarousel;
