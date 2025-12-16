import React from 'react';
import '../styles/EventCard.css';

const EventCard = ({ image, date, title, location }) => {
  return (
    <div className="event-card">
      <img src={image} alt={title} />
      <div className="event-overlay">
        <div className="event-date">{date}</div>
        <div className="event-title">{title}</div>
        <div className="event-location">{location}</div>
      </div>
    </div>
  );
};

export default EventCard;
