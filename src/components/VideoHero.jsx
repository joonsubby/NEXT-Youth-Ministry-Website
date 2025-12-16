import React from 'react';
import '../styles/VideoHero.css';

const VideoHero = () => {
  return (
    <section className="video-hero" id="home">
      <video autoPlay muted loop playsInline>
        <source
          src="/NEXT Summer Retreat 2024 - nextccs (1080p, h264).mp4"
          type="video/mp4"
        />
      </video>
      <div className="video-overlay"></div>
      <div className="hero-text-container">
        <h1 className="hero-main-title">NEXT</h1>
        <p className="hero-sub-title">Youth Ministry</p>
      </div>
    </section>
  );
};

export default VideoHero;
