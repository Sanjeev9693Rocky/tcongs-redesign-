function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-container">
        <div className="about-visual">
          <div className="about-main-card">
            <div className="about-card-top">
              <span>OUR APPROACH</span>
              <span>2026</span>
            </div>

            <div className="about-circle">
              <div className="circle-text">
                DIGITAL
                <br />
                INNOVATION
              </div>
            </div>

            <div className="about-card-bottom">
              <span>Strategy</span>
              <span>Design</span>
              <span>Technology</span>
            </div>
          </div>

          <div className="experience-card">
            <strong>5+</strong>
            <span>Years of<br />Experience</span>
          </div>
        </div>

        <div className="about-content">
          <div className="section-label">
            <span></span>
            WHO WE ARE
          </div>

          <h2>
            Technology with
            <span> purpose.</span>
          </h2>

          <p>
            TCONGS Infotech is a digital technology company focused on helping
            businesses build, launch and grow through smart technology.
          </p>

          <p>
            We combine creative thinking, modern design and reliable
            engineering to create digital solutions that solve real business
            problems.
          </p>

          <div className="about-points">
            <div>
              <span>✓</span>
              <p>Business-first digital strategy</p>
            </div>

            <div>
              <span>✓</span>
              <p>Modern and scalable technology</p>
            </div>

            <div>
              <span>✓</span>
              <p>Long-term partnership & support</p>
            </div>
          </div>

          <a href="#contact" className="text-link">
            Discover our story <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;