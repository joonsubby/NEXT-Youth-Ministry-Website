import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';

const Service = () => {
  return (
    <PageTransition>
      <Header />
      <PageHero title="Service" subtitle="Making a Difference Together" />

      <section className="page-section">
        <div className="page-content">
          <h2>Weekly Service Times</h2>
          <div className="service-schedule">
            <div className="service-card">
              <h3>Friday Youth Night</h3>
              <p className="service-time">7:00 PM - 9:00 PM</p>
              <p>
                Join us every Friday for worship, teaching, games, and community. This
                is our main weekly gathering where we grow in faith together.
              </p>
              <p>
                <strong>Location:</strong> Youth Center<br />
                123 Church Street, Seattle, WA 98101
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="page-content">
          <h2>What to Expect</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Worship</h3>
              <p>
                We start with 20-30 minutes of energetic worship, creating space to
                connect with God through music and praise.
              </p>
            </div>
            <div className="info-card">
              <h3>Teaching</h3>
              <p>
                Relevant, biblical teaching that speaks to the real challenges and
                questions students face today.
              </p>
            </div>
            <div className="info-card">
              <h3>Community</h3>
              <p>
                Time to hang out, play games, and build authentic friendships with
                other students who share your faith.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-content">
          <h2>Service Opportunities</h2>
          <p style={{ maxWidth: '700px', margin: '0 auto 2rem', textAlign: 'center' }}>
            We believe faith is lived out through action. Throughout the year, we serve
            our community in various ways:
          </p>
          <div className="service-list">
            <div className="service-item">
              <h3>Community Service Days</h3>
              <p>
                Monthly opportunities to serve at local food banks, homeless shelters,
                and community organizations.
              </p>
            </div>
            <div className="service-item">
              <h3>Mission Trips</h3>
              <p>
                Annual summer mission trips where we serve communities in need and grow
                in our faith together.
              </p>
            </div>
            <div className="service-item">
              <h3>Church Ministry Teams</h3>
              <p>
                Join our worship team, tech team, hospitality team, or serve in children's
                ministry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section-alt" style={{ backgroundColor: '#000', color: '#fff' }}>
        <div className="page-content">
          <h2>Recent Messages & Events</h2>
          <div className="elfsight-app-ef65cfb3-cf6e-4b2b-9ecb-90553cecb0b1" data-elfsight-app-lazy></div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default Service;
