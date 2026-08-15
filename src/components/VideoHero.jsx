import "./VideoHero.css";

function VideoHero() {
  return (
    <section className="video-hero" id="home">

      {/* Background Glow */}
      <div className="hero-glow hero-glow-yellow"></div>
      <div className="hero-glow hero-glow-green"></div>

      <div className="video-hero-container">

        {/* LEFT CONTENT */}
        <div className="video-hero-content">

          <div className="hero-mini-label">
            DIGITAL SOLUTIONS FOR MODERN BRANDS
          </div>

          <h1>
            Build.
            <br />
            Scale.
            <br />
            <span>Grow.</span>
          </h1>

          <h2>
            Your Digital Business.
          </h2>

          <p>
            At Tcongs Infotech, we deliver powerful web, app, and
            marketing solutions designed to help your business grow
            faster, scale smarter, and succeed globally.
          </p>

          <div className="hero-buttons">

            <a href="#contact" className="hero-primary-btn">
              Start Your Project
              <span>↗</span>
            </a>

            <a href="#services" className="hero-secondary-btn">
              Explore Services
            </a>

          </div>

        </div>


        {/* RIGHT VIDEO */}
        <div className="video-hero-media">

          <div className="video-frame">

            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/videos/hero-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Dark overlay */}
            <div className="video-overlay"></div>

            {/* Video top label */}
            <div className="video-label">
              <span className="video-dot"></span>
              WE CREATE DIGITAL
            </div>

            {/* Bottom content */}
            <div className="video-caption">
              <span>01</span>

              <div>
                <strong>Ideas into experiences.</strong>
                <small>Designed for growth.</small>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom scroll indicator */}
      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  );
}

export default VideoHero;