import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';

const Events = () => {
  const eventsList = [
    {
      image: '/DSC00304.JPG',
      title: 'Night of Worship',
      date: 'Friday, May 2nd, 2025 | 7:00 PM',
      description: "Join us for a powerful evening of worship and prayer. We'll be worshiping together, hearing testimonies, and seeking God's presence as a community.",
      location: 'Youth Center'
    },
    {
      image: '/DSC00312.JPG',
      title: 'Community Service Day',
      date: 'Saturday, May 10th, 2025 | 9:00 AM',
      description: "Make a difference in our local community! We'll be serving at various locations around the city, showing God's love through action.",
      location: 'Meet at Church'
    },
    {
      image: '/DSC00343.JPG',
      title: 'Game Night',
      date: 'Friday, May 17th, 2025 | 7:00 PM',
      description: 'Epic games, great food, and amazing community! Bring your friends for a night of fun, laughter, and building friendships.',
      location: 'Youth Center'
    }
  ];

  return (
    <PageTransition>
      <Header />
      <PageHero title="Events" subtitle="What's Happening at NEXT" />

      <section className="page-section">
        <div className="page-content">
          <h2>Upcoming Events</h2>
          <div className="event-list">
            {eventsList.map((event, index) => (
              <div key={index} className="event-item">
                <div className="event-item-image">
                  <img src={event.image} alt={event.title} />
                </div>
                <div className="event-item-content">
                  <h3>{event.title}</h3>
                  <p className="event-item-date">{event.date}</p>
                  <p>{event.description}</p>
                  <p><strong>Location:</strong> {event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default Events;
