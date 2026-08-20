import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-grid"></div>

        <div className="hero-glow"></div>

        <div className="hero-content">

          <div className="hero-tag">
            <span></span>
            CINEMATIC CONTENT
          </div>

          <h1>
            <span className="blue-word">We</span> make brands
            <br />
            <span className="blue-word">worth</span> watching.
          </h1>

          <p className="hero-description">
            ReelYou creates cinematic videos and creative content
            that capture attention, tell stories and make your brand
            impossible to ignore.
          </p>

          <div className="hero-actions">

            <Link
              to="/portfolio"
              className="hero-primary"
            >
              Explore Our Work
              <span>→</span>
            </Link>

            <Link
              to="/about"
              className="hero-secondary"
            >
              Discover ReelYou
            </Link>

          </div>

        </div>

        <div className="hero-scroll">
          <span></span>
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* SERVICES PREVIEW */}
      <section className="home-services">

        <div className="services-header">

          <p className="services-label">
            WHAT WE DO
          </p>

          <h2>
            Content that makes
            <span> people stop scrolling.</span>
          </h2>

          <p className="services-intro">
            From cinematic brand films to social media content,
            we create visuals designed to make your business stand out.
          </p>

        </div>

        <Link
          to="/services"
          className="home-section-button"
        >
          Explore Our Services
          <span>→</span>
        </Link>

      </section>


      {/* PORTFOLIO PREVIEW */}
      <section className="home-portfolio">

        <div className="portfolio-header">

          <div>

            <p className="portfolio-label">
              SELECTED WORK
            </p>

            <h2>
              Stories made to
              <span> be seen.</span>
            </h2>

          </div>

          <p className="portfolio-intro">
            A glimpse into the brands, businesses and moments
            we have brought to life through video.
          </p>

        </div>

        <Link
          to="/portfolio"
          className="home-section-button"
        >
          View Our Work
          <span>→</span>
        </Link>

      </section>


      {/* CTA */}
      <section className="home-cta">

        <p className="contact-label">
          HAVE A PROJECT?
        </p>

        <h2>
          Let's create something
          <br />
          <span>worth watching.</span>
        </h2>

        <Link
          to="/contact"
          className="contact-button"
        >
          Connect With Us.
          <span>→</span>
        </Link>

      </section>
    </>
  );
}

export default Home;