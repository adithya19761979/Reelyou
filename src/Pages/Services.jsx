import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      number: "01",
      icon: "◉",
      title: "Brand Films",
      description:
        "Cinematic videos that capture your brand, story and personality and turn them into something people remember.",
    },
    {
      number: "02",
      icon: "✦",
      title: "Social Media Content",
      description:
        "Scroll-stopping reels and short-form videos created to capture attention and keep your audience watching.",
    },
    {
      number: "03",
      icon: "◆",
      title: "Food & Product Films",
      description:
        "High-quality visuals that make your food and products look as good as they deserve.",
    },
    {
      number: "04",
      icon: "○",
      title: "Event Coverage",
      description:
        "We capture the energy, emotions and moments that make your event memorable.",
    },
  ];

  return (
    <section className="services-page">

      {/* SERVICES HERO */}
      <div className="services-hero">

        <div className="services-hero-content">

          <p className="services-label">
            WHAT WE DO
          </p>

          <h1>
            Content that makes
            <br />
            <span>people stop scrolling.</span>
          </h1>

          <p className="services-hero-text">
            We create cinematic visuals that help brands,
            businesses and products get noticed in a world
            full of noise.
          </p>

        </div>

        <div className="services-hero-number">
          
        </div>

      </div>


      {/* SERVICES INTRO */}
      <div className="services-intro-section">

        <div className="services-intro-heading">

          <p className="services-small-label">
            OUR SERVICES
          </p>

          <h2>
            Your story.
            <br />
            <span>Our craft.</span>
          </h2>

        </div>

        <div className="services-intro-text">

          <p>
            Every business has something worth saying.
            Our job is to turn that message into visuals
            that people actually want to watch.
          </p>

          <p>
            Whether you need a brand film, a social media
            reel, product visuals or event coverage, we
            approach every project with creativity and purpose.
          </p>

        </div>

      </div>


      {/* SERVICE CARDS */}
      <div className="services-list">

        {services.map((service) => (
          <div
            className="service-card"
            key={service.number}
          >

            <div className="service-card-top">

              <span className="service-number">
                {service.number}
              </span>

              <span className="service-icon">
                {service.icon}
              </span>

            </div>

            <div className="service-card-content">

              <h3>
                {service.title}
              </h3>

              <p>
                {service.description}
              </p>

            </div>

            <span className="service-arrow">
              ↗
            </span>

          </div>
        ))}

      </div>


      {/* PROCESS */}
      <div className="services-process">

        <div className="services-process-header">

          <p className="services-small-label">
            HOW WE WORK
          </p>

          <h2>
            From idea
            <br />
            <span>to final frame.</span>
          </h2>

        </div>


        <div className="process-grid">

          <div className="process-item">
            <span>01</span>
            <h3>Understand</h3>
            <p>
              We learn about your brand, your audience
              and what you want to achieve.
            </p>
          </div>

          <div className="process-item">
            <span>02</span>
            <h3>Create</h3>
            <p>
              We plan the visuals, capture the footage
              and bring your concept to life.
            </p>
          </div>

          <div className="process-item">
            <span>03</span>
            <h3>Deliver</h3>
            <p>
              We edit and refine every frame until the
              final video is ready to make an impact.
            </p>
          </div>

        </div>

      </div>


      {/* CTA */}
      <div className="services-cta">

        <p className="services-small-label">
          HAVE A PROJECT?
        </p>

        <h2>
          Your brand deserves
          <br />
          <span>to be seen.</span>
        </h2>

        <Link
          to="/contact"
          className="services-button"
        >
          Let's Talk
          <span>→</span>
        </Link>

      </div>

    </section>
  );
}

export default Services;