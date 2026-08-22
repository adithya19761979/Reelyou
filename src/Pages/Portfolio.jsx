import React, { useEffect, useRef, useState } from "react";

import cookingVideo from "../assets/Videos/Cooking.mp4";
import brandFilmVideo from "../assets/Videos/BrandFilm.mp4";
import cafeVideo from "../assets/Videos/Cafe.mp4";
import momentsVideo from "../assets/Videos/Moments.mp4";

function Portfolio() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videoRefs = useRef([]);

  const projects = [
    {
      number: "01",
      category: "FOOD & HOSPITALITY",
      title: "Cinematic Food Stories",
      size: "portfolio-large",
      video: cookingVideo,
    },
    {
      number: "02",
      category: "BRAND CONTENT",
      title: "Brand Identity Films",
      size: "",
      video: brandFilmVideo,
    },
    {
      number: "03",
      category: "SOCIAL MEDIA",
      title: "Scroll Stopping Reels",
      size: "",
      video: cafeVideo,
    },
    {
      number: "04",
      category: "EVENTS",
      title: "Moments In Motion",
      size: "portfolio-large",
      video: momentsVideo,
    },
  ];

  /* ========================================
     SMART VIDEO PLAYBACK
  ======================================== */

  useEffect(() => {
    const videos = videoRefs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            // Pause every other video
            videos.forEach((otherVideo) => {
              if (otherVideo && otherVideo !== video) {
                otherVideo.pause();
              }
            });

            // Start only the visible video
            video.play().catch(() => {});
          } else {
            // Pause videos that leave the screen
            video.pause();
          }
        });
      },
      {
        rootMargin: "200px 0px",
        threshold: 0.25,
      }
    );

    videos.forEach((video) => {
      if (video) {
        observer.observe(video);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  /* ========================================
     OPEN VIDEO
  ======================================== */

  const openVideo = (project) => {
    videoRefs.current.forEach((video) => {
      if (video) {
        video.pause();
      }
    });

    setSelectedVideo(project);

    window.history.pushState(
      { portfolioVideo: true },
      "",
      window.location.href
    );
  };

  /* ========================================
     CLOSE VIDEO
  ======================================== */

  const closeVideo = () => {
    if (window.history.state?.portfolioVideo) {
      window.history.back();
    } else {
      setSelectedVideo(null);
    }
  };

  /* ========================================
     HANDLE BROWSER BACK BUTTON
  ======================================== */

  useEffect(() => {
    const handlePopState = () => {
      setSelectedVideo(null);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <section className="portfolio" id="portfolio">

      {/* ========================================
          HEADER
      ======================================== */}

      <div className="portfolio-header">

        <div className="portfolio-heading">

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

      {/* ========================================
          PROJECT GRID
      ======================================== */}

      <div className="portfolio-grid">

        {projects.map((project, index) => (

          <div
            className={`portfolio-card ${project.size}`}
            key={project.number}
          >

            {/* VIDEO */}

            <div className="portfolio-placeholder">

              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                src={project.video}
                muted
                loop
                playsInline
                preload="none"
              />

              {/* CINEMATIC OVERLAY */}

              <div className="portfolio-video-overlay"></div>

              {/* PROJECT NUMBER */}

              <span className="portfolio-number">
                {project.number}
              </span>

            </div>

            {/* PROJECT INFO */}

            <div className="portfolio-info">

              <p>
                {project.category}
              </p>

              <h3>
                {project.title}
              </h3>

              <button
                type="button"
                className="portfolio-view"
                onClick={() => openVideo(project)}
              >
                VIEW PROJECT →
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* ========================================
          FULL VIDEO MODAL
      ======================================== */}

      {selectedVideo && (

        <div
          className="portfolio-modal"
          onClick={closeVideo}
        >

          <div
            className="portfolio-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="portfolio-modal-close"
              onClick={closeVideo}
              aria-label="Close video"
            >
              ×
            </button>

            {/* VIDEO */}

            <video
              src={selectedVideo.video}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
            />

            {/* VIDEO INFORMATION */}

            <div className="portfolio-modal-info">

              <span>
                {selectedVideo.category}
              </span>

              <h3>
                {selectedVideo.title}
              </h3>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default Portfolio;