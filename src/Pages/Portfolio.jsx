import React, { useEffect, useRef, useState } from "react";

import cookingVideo from "../assets/Videos/Cooking.mP4";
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

  useEffect(() => {
    const videos = videoRefs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            videos.forEach((otherVideo) => {
              if (otherVideo && otherVideo !== video) {
                otherVideo.pause();
              }
            });

            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        rootMargin: "100px 0px",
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

  const closeVideo = () => {
    if (window.history.state?.portfolioVideo) {
      window.history.back();
    } else {
      setSelectedVideo(null);
    }
  };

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

      <div className="portfolio-grid">

        {projects.map((project, index) => (
          <div
            className={`portfolio-card ${project.size}`}
            key={project.number}
          >

            <div className="portfolio-placeholder">

              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                src={project.video}
                muted
                loop
                playsInline
                preload="metadata"
              />

              <div className="portfolio-video-overlay"></div>

              <span className="portfolio-number">
                {project.number}
              </span>

            </div>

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

      {selectedVideo && (
        <div
          className="portfolio-modal"
          onClick={closeVideo}
        >

          <div
            className="portfolio-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="portfolio-modal-close"
              onClick={closeVideo}
              aria-label="Close video"
            >
              ×
            </button>

            <video
              src={selectedVideo.video}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
            />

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