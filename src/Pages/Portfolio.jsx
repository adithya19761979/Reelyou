import React from "react";

function Portfolio() {
  const projects = [
    {
      number: "01",
      category: "FOOD & HOSPITALITY",
      title: "Cinematic Food Stories",
      size: "portfolio-large",
    },
    {
      number: "02",
      category: "BRAND CONTENT",
      title: "Brand Identity Films",
      size: "",
    },
    {
      number: "03",
      category: "SOCIAL MEDIA",
      title: "Scroll Stopping Reels",
      size: "",
    },
    {
      number: "04",
      category: "EVENTS",
      title: "Moments In Motion",
      size: "portfolio-large",
    },
  ];

  return (
    <section className="portfolio" id="portfolio">

      {/* HEADER */}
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


      {/* PROJECT GRID */}
      <div className="portfolio-grid">

        {projects.map((project) => (

          <div
            className={`portfolio-card ${project.size}`}
            key={project.number}
          >

            {/* VISUAL AREA */}
            <div className="portfolio-placeholder">

              <div className="portfolio-placeholder-glow"></div>

              <span>{project.number}</span>

              <div className="portfolio-play">
                →
              </div>

            </div>


            {/* PROJECT INFO */}
            <div className="portfolio-info">

              <p>{project.category}</p>

              <h3>{project.title}</h3>

              <span className="portfolio-view">
                VIEW PROJECT →
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Portfolio;