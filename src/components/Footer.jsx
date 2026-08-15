function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <div className="brand-mark">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div>
                <div className="brand-name">TCONGS</div>
                <div className="brand-subtitle">INFOTECH</div>
              </div>
            </a>

            <p>
              Building smart digital solutions for modern businesses.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <h4>Explore</h4>
              <a href="#home">Home</a>
              <a href="#about">Company</a>
              <a href="#services">Solutions</a>
              <a href="#process">Process</a>
            </div>

            <div>
              <h4>Services</h4>
              <a href="#services">Web Development</a>
              <a href="#services">App Development</a>
              <a href="#services">UI / UX Design</a>
              <a href="#services">Digital Marketing</a>
            </div>

            <div>
              <h4>Connect</h4>
              <a href="#contact">Contact Us</a>
              <a href="mailto:info@tcongsinfotech.com">
                Email
              </a>
              <a href="#contact">Start a Project</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 TCONGS Infotech. All rights reserved.
          </span>

          <span>
            Designed & Developed with purpose.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;