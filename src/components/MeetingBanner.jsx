import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/MeetingBanner.css';

const MeetingBanner = () => {
  return (
    <section className="meeting-banner" id="meetings">
      <div className="meeting-content">
        <div className="meeting-image">
          <img src="/DSCF0137-Enhanced-NR.jpg" alt="NEXT Youth Group" />
        </div>
        <div className="meeting-text">
          <h2>Join Us Every Sunday</h2>
          <p className="meeting-description">
            NEXT Youth Ministry gathers every Sunday for a time of worship, community,
            and growing together in faith. Whether you're new or have been coming for
            years, there's a place for you here.
          </p>
          <div className="meeting-details">
            <p className="meeting-info-bold">12:00 PM - 1:45 PM</p>
            <p className="meeting-info-regular">
              CCS Building 2 | 3700 Monte Villa Pkwy
            </p>
          </div>
          <Link to="/connect" className="cta-button-alt">Learn More</Link>
        </div>
      </div>
    </section>
  );
};

export default MeetingBanner;
