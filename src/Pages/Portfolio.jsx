import React, { useEffect, useState } from "react";

const cookingVideo = "YOUR_COOKING_CLOUDINARY_URL";
const brandFilmVideo = "YOUR_BRANDFILM_CLOUDINARY_URL";
const cafeVideo = "YOUR_CAFE_CLOUDINARY_URL";
const momentsVideo = "YOUR_MOMENTS_CLOUDINARY_URL";

function Portfolio() {
  const [selectedVideo, setSelectedVideo] = useState(null);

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
     OPEN VIDEO
  ======================================== */

  const openVideo = (project) => {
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

        {projects.map((project) => (

          <div
            className={`portfolio-card ${project.size}`}
            key={project.number}
          >

            {/* VIDEO */}

            <div className="portfolio-placeholder">

              <video
                src={project.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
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