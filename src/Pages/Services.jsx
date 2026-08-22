import React from "react";
import { Link } from "react-router-dom";

import weddingsImage from "../assets/Images/Weddings.jpeg";
import housewarmingImage from "../assets/Images/Housewarming.jpeg";
import brandsImage from "../assets/Images/Brands.jpeg";
import socialMediaImage from "../assets/Images/Socialmedia.jpeg";
import foodImage from "../assets/Images/Food.jpeg";
import celebrationsImage from "../assets/Images/Celebrations.jpeg";

function Services() {
  const services = [
    {
      number: "01",
      title: "Weddings",
      description:
        "Cinematic wedding films that capture the emotions, celebrations, people and unforgettable moments of your special day.",
      image: weddingsImage,
    },
    {
      number: "02",
      title: "Housewarming & Family Events",
      description:
        "Beautifully crafted videos that preserve the joy, traditions and memories of housewarmings, birthdays, engagements and family celebrations.",
      image: housewarmingImage,
    },
    {
      number: "03",
      title: "Brand & Business Films",
      description:
        "Professional videos that showcase your brand, products, services and story in a way that connects with your audience.",
      image: brandsImage,
    },
    {
      number: "04",
      title: "Social Media Reels",
      description:
        "Creative, engaging short-form videos designed to grab attention and give your social media presence a fresh look.",
      image: socialMediaImage,
    },
    {
      number: "05",
      title: "Food & Product Videos",
      description:
        "High-quality visuals that make your food and products look appealing, premium and memorable.",
      image: foodImage,
    },
    {
      number: "06",
      title: "Events & Celebrations",
      description:
        "Energetic event coverage that captures the atmosphere, emotions and moments you'll want to remember.",
      image: celebrationsImage,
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

        <div className="services-hero-number"></div>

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
            Every story has something worth remembering.
            Our job is to turn those moments into visuals
            that people actually want to watch.
          </p>

          <p>
            From weddings and family celebrations to brand
            films, social media content and product visuals,
            we approach every project with creativity and purpose.
          </p>

        </div>

      </div>


      {/* SERVICES */}
      <div className="services-list">

        {services.map((service) => (

          <div
            className="service-card"
            key={service.number}
            style={{
              backgroundImage: `url(${service.image})`,
            }}
          >

            {/* IMAGE OVERLAY */}
            <div className="service-card-overlay"></div>

            {/* SERVICE CONTENT */}
            <div className="service-card-content">

              <span className="service-number">
                {service.number}
              </span>

              <h3>
                {service.title}
              </h3>

              <p>
                {service.description}
              </p>

            </div>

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

            <h3>
              Understand
            </h3>

            <p>
              We learn about your brand, your audience
              and what you want to achieve.
            </p>

          </div>


          <div className="process-item">

            <span>02</span>

            <h3>
              Create
            </h3>

            <p>
              We plan the visuals, capture the footage
              and bring your concept to life.
            </p>

          </div>


          <div className="process-item">

            <span>03</span>

            <h3>
              Deliver
            </h3>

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