import React from 'react';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <Header />
      <PageHero title="About NEXT" subtitle="Building the Next Generation" />

      <section className="page-section">
        <div className="page-content">
          <h2>Our Story</h2>
          <p>
            NEXT was founded with a simple but powerful vision: to create a space where
            young people could grow in their faith, build authentic friendships, and
            discover their purpose. We believe that the next generation has the potential
            to change the world, and we're committed to walking alongside them on that journey.
          </p>
          <p>
            What started as a small gathering has grown into a thriving community of students
            who are passionate about following Jesus and making a difference in their schools,
            families, and communities.
          </p>
        </div>
      </section>

      <section className="page-section page-section-alt">
        <div className="page-content">
          <h2>What We Believe</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Scripture</h3>
              <p>
                The Bible is our foundation. We believe it's God's word and the ultimate
                guide for life and faith.
              </p>
            </div>
            <div className="info-card">
              <h3>Community</h3>
              <p>
                We're better together. Real growth happens in the context of authentic
                relationships.
              </p>
            </div>
            <div className="info-card">
              <h3>Purpose</h3>
              <p>
                Every student has a unique calling. We help young people discover and
                live out their God-given purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
};

export default About;
