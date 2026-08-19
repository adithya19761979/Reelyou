import React from "react";
import "./App.css";
import logo from "./assets/Logo/ReelYou.png";

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="navbar-logo">
          <img src={logo} alt="ReelYou" />
        </div>

        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>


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

      <button className="hero-primary">
        Explore Our Work
        <span>→</span>
      </button>

      <a href="#about" className="hero-secondary">
        Discover ReelYou
      </a>

    </div>

  </div>

  <div className="hero-scroll">
    <span></span>
    SCROLL TO EXPLORE
  </div>

</section>


      {/* ABOUT */}
<section className="about" id="about">

  <div className="about-content">

    <p className="about-label">
      ABOUT REELYOU
    </p>

    <h2>
      Your business has a story.
      <br />
      <span>We turn it into content people want to watch.</span>
    </h2>

    <p>
      ReelYou creates cinematic, social-media-ready content
      for cafés, restaurants, businesses, brands, products
      and events.
    </p>

    <button className="about-button">
      Discover ReelYou
      <span>→</span>
    </button>

  </div>

  <div className="about-logo">
    <div className="logo-ring"></div>

    <img src={logo} alt="ReelYou Logo" />

  </div>

</section>
{/* SERVICES */}
<section className="services" id="services">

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


  <div className="services-grid">

    <div className="service-card">
      <div className="service-number">01</div>

      <div className="service-icon">◉</div>

      <h3>Brand Films</h3>

      <p>
        Cinematic videos that capture your brand,
        story and personality.
      </p>

      <span className="service-arrow">↗</span>
    </div>


    <div className="service-card">
      <div className="service-number">02</div>

      <div className="service-icon">✦</div>

      <h3>Social Media Content</h3>

      <p>
        Scroll-stopping reels and short-form videos
        created for modern audiences.
      </p>

      <span className="service-arrow">↗</span>
    </div>


    <div className="service-card">
      <div className="service-number">03</div>

      <div className="service-icon">◆</div>

      <h3>Food & Product Films</h3>

      <p>
        High-quality visuals that make your products
        look as good as they deserve.
      </p>

      <span className="service-arrow">↗</span>
    </div>


    <div className="service-card">
      <div className="service-number">04</div>

      <div className="service-icon">○</div>

      <h3>Event Coverage</h3>

      <p>
        We capture the energy, emotions and moments
        that make your event memorable.
      </p>

      <span className="service-arrow">↗</span>
    </div>

  </div>

</section>
{/* PORTFOLIO */}
<section className="portfolio" id="portfolio">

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


  <div className="portfolio-grid">

    <div className="portfolio-card portfolio-large">

      <div className="portfolio-placeholder">
        <span>01</span>
      </div>

      <div className="portfolio-info">
        <p>FOOD & HOSPITALITY</p>
        <h3>Cinematic Food Stories</h3>
      </div>

    </div>


    <div className="portfolio-card">

      <div className="portfolio-placeholder">
        <span>02</span>
      </div>

      <div className="portfolio-info">
        <p>BRAND CONTENT</p>
        <h3>Brand Identity Films</h3>
      </div>

    </div>


    <div className="portfolio-card">

      <div className="portfolio-placeholder">
        <span>03</span>
      </div>

      <div className="portfolio-info">
        <p>SOCIAL MEDIA</p>
        <h3>Scroll Stopping Reels</h3>
      </div>

    </div>


    <div className="portfolio-card portfolio-large">

      <div className="portfolio-placeholder">
        <span>04</span>
      </div>

      <div className="portfolio-info">
        <p>EVENTS</p>
        <h3>Moments In Motion</h3>
      </div>

    </div>

  </div>

</section>
    </div>
  );
}

export default App;