import React from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-header">

        <p className="contact-label">
          LET'S CONNECT
        </p>

        <h2>
          Let's create something
          <br />
          <span>worth watching.</span>
        </h2>

        <p className="contact-intro">
          Have a brand, business, product or event that deserves
          attention? Connect with ReelYou and let's bring your
          story to life.
        </p>

      </div>

      <div className="contact-content">

        <div className="contact-info">

          {/* WHATSAPP */}
          <a
            href="https://wa.me/918106727818"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaWhatsapp />
            </div>

            <div>
              <span>PHONE / WHATSAPP</span>
              <p>+91 8106727818</p>
            </div>

            <span className="contact-arrow">↗</span>
          </a>


          {/* EMAIL */}
          <a
            href="mailto:wereelyou99@gmail.com"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <span>EMAIL</span>
              <p>wereelyou99@gmail.com</p>
            </div>

            <span className="contact-arrow">↗</span>
          </a>


          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/wereelyouu/"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaInstagram />
            </div>

            <div>
              <span>INSTAGRAM</span>
              <p>@wereelyouu</p>
            </div>

            <span className="contact-arrow">↗</span>
          </a>


          {/* YOUTUBE */}
          <a
            href="https://www.youtube.com/@ReelYou99"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaYoutube />
            </div>

            <div>
              <span>YOUTUBE</span>
              <p>ReelYou99</p>
            </div>

            <span className="contact-arrow">↗</span>
          </a>


          {/* LOCATION */}
          <div className="contact-item">

            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <span>LOCATION</span>
              <p>Ongole, Andhra Pradesh</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;