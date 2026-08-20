import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo/ReelYou.png";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">

          <Link to="/">
            <img
              src={logo}
              alt="ReelYou"
            />
          </Link>

          <p>
            Cinematic content for brands
            worth watching.
          </p>

        </div>


        {/* NAVIGATION */}
        <div className="footer-links">

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/services">Services</Link>

          <Link to="/portfolio">Portfolio</Link>

          <Link to="/contact">Contact</Link>

        </div>


        {/* SOCIAL */}
        <div className="footer-social">

          <a
            href="https://www.instagram.com/wereelyouu/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://www.youtube.com/@ReelYou99"
            target="_blank"
            rel="noreferrer"
          >
            YouTube
          </a>

          <a
            href="https://wa.me/918106727818"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

        </div>

      </div>


      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <p>
          © 2026 ReelYou. All rights reserved.
        </p>

        <p>
          Crafted with creativity.
        </p>

      </div>

    </footer>
  );
}

export default Footer;