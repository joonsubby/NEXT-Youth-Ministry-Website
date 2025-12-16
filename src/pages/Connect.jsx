import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';

const Connect = () => {
  return (
    <PageTransition>
      <Header />
      <PageHero title="Get Connected" subtitle="We'd Love to Meet You" />

      <section className="page-section">
        <div className="page-content">
          <h2>Ways to Connect</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>New Here?</h3>
              <p>
                Come check us out on a Friday night! Look for someone with a yellow
                lanyard - they'll be happy to show you around and answer any questions
                you have.
              </p>
            </div>
            <div className="info-card">
              <h3>Join Our Group Chat</h3>
              <p>
                Stay updated on events, prayer requests, and group hangouts. We use
                GroupMe to stay connected throughout the week.
              </p>
            </div>
            <div className="info-card">
              <h3>Small Groups</h3>
              <p>
                Join a small group for deeper friendships and spiritual growth. Groups
                meet weekly in homes throughout the area.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="page-content">
          <h2>Follow Us Online</h2>
          <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Stay connected with NEXT throughout the week! Follow us on social media
            for updates, encouragement, and behind-the-scenes content.
          </p>
          <div className="social-grid">
            <a href="https://www.instagram.com/nextccs/" target="_blank" rel="noopener noreferrer" className="social-card">
              <h3>Instagram</h3>
              <p>@nextccs</p>
            </a>
            <a href="https://www.facebook.com/nextccs" target="_blank" rel="noopener noreferrer" className="social-card">
              <h3>Facebook</h3>
              <p>NEXT Youth Ministry</p>
            </a>
            <a href="https://www.youtube.com/@nextccs/" target="_blank" rel="noopener noreferrer" className="social-card">
              <h3>YouTube</h3>
              <p>@nextccs</p>
            </a>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-content">
          <h2>Contact Us</h2>
          <div className="contact-info">
            <p><strong>Email:</strong> next@church.org</p>
            <p><strong>Location:</strong> Youth Center, 123 Church Street, Seattle, WA 98101</p>
            <p><strong>Meeting Time:</strong> Every Friday, 7:00 PM - 9:00 PM</p>
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default Connect;
