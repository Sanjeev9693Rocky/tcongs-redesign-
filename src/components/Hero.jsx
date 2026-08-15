function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Trusted digital technology partner
          </div>

          <h1>
            We Build Digital
            <span> Experiences</span>
            <br />
            That Move Businesses.
          </h1>

          <p className="hero-description">
            From strategy to scalable technology, we help ambitious brands
            transform ideas into powerful digital products, websites and
            experiences.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-btn">
              Start a Project
              <span>↗</span>
            </a>

            <a href="#services" className="secondary-btn">
              Explore Services
              <span>→</span>
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <div>W</div>
              <div>A</div>
              <div>D</div>
              <div>+</div>
            </div>

            <div>
              <strong>50+ projects delivered</strong>
              <small>Trusted by growing businesses</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="hero-orb">
            <div className="orb-inner"></div>
            <div className="orb-highlight"></div>
          </div>

          <div className="floating-card card-top">
            <span className="card-icon">✦</span>
            <div>
              <strong>Smart Solutions</strong>
              <small>Built for scale</small>
            </div>
          </div>

          <div className="floating-card card-bottom">
            <div className="mini-chart">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div>
              <strong>+86.4%</strong>
              <small>Business growth</small>
            </div>
          </div>

          <div className="visual-tag tag-left">
            <span>01</span>
            Design
          </div>

          <div className="visual-tag tag-right">
            <span>02</span>
            Develop
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div></div>
      </div>
    </section>
  );
}

export default Hero;