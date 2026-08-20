import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo/ReelYou.png";

function About() {
  return (
    <section className="about-page">

      {/* ABOUT HERO */}
      <div className="about-hero">

        <div className="about-hero-content">

          <p className="about-label">
            ABOUT REELYOU
          </p>

          <h1>
            Your business has
            <br />
            <span>a story.</span>
          </h1>

          <p className="about-hero-text">
            We turn that story into cinematic content
            people want to watch, remember and share.
          </p>

        </div>

        <div className="about-hero-number">
          01
        </div>

      </div>


      {/* MAIN ABOUT */}
      <div className="about-main">

        <div className="about-main-content">

          <p className="about-small-label">
            WHO WE ARE
          </p>

          <h2>
            We create visuals
            <br />
            <span>with a purpose.</span>
          </h2>

          <p>
            ReelYou is a creative content studio focused on
            cinematic video production for modern businesses,
            brands and creators.
          </p>

          <p>
            From cafés and restaurants to products, events and
            growing businesses, we create visual stories that
            capture attention and communicate what makes your
            brand different.
          </p>

          <p>
            Every frame is created with intention — from the
            first shot to the final edit.
          </p>

          <Link
            to="/services"
            className="about-button"
          >
            Explore Our Services
            <span>→</span>
          </Link>

        </div>


        {/* LOGO */}
        <div className="about-visual">

          <div className="about-visual-glow"></div>

          <div className="logo-ring"></div>

          <img
            src={logo}
            alt="ReelYou"
          />

          <div className="about-visual-text">
            <span>CREATE</span>
            <span>CAPTURE</span>
            <span>CONNECT</span>
          </div>

        </div>

      </div>


      {/* WHAT MAKES US DIFFERENT */}
      <div className="about-values">

        <div className="about-values-header">

          <p className="about-small-label">
            OUR APPROACH
          </p>

          <h2>
            More than just
            <br />
            <span>another video.</span>
          </h2>

        </div>


        <div className="about-values-grid">

          <div className="about-value-card">

            <span>01</span>

            <h3>
              Cinematic
            </h3>

            <p>
              We focus on composition, movement, lighting
              and storytelling to make every frame count.
            </p>

          </div>


          <div className="about-value-card">

            <span>02</span>

            <h3>
              Creative
            </h3>

            <p>
              Your brand isn't like everyone else.
              Your content shouldn't look like it either.
            </p>

          </div>


          <div className="about-value-card">

            <span>03</span>

            <h3>
              Purposeful
            </h3>

            <p>
              Beautiful visuals are only the beginning.
              We create content designed to get attention.
            </p>

          </div>

        </div>

      </div>


      {/* FINAL CTA */}
      <div className="about-cta">

        <p className="about-small-label">
          READY TO TELL YOUR STORY?
        </p>

        <h2>
          Let's make your brand
          <br />
          <span>worth watching.</span>
        </h2>

        <Link
          to="/contact"
          className="about-button"
        >
          Let's Talk
          <span>→</span>
        </Link>

      </div>

    </section>
  );
}

export default About;