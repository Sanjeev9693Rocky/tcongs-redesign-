import { useEffect, useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Current visible section
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  // Detect which section is currently visible
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-80px 0px -40% 0px",
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="brand" onClick={closeMenu}>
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


        {/* Navigation */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <a
            href="#home"
            onClick={closeMenu}
            className={activeSection === "home" ? "active" : ""}
          >
            Home
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className={activeSection === "about" ? "active" : ""}
          >
            Company
          </a>

          <a
            href="#services"
            onClick={closeMenu}
            className={activeSection === "services" ? "active" : ""}
          >
            Solutions
          </a>

          <a
            href="#expertise"
            onClick={closeMenu}
            className={activeSection === "expertise" ? "active" : ""}
          >
            Expertise
          </a>

          <a
            href="#process"
            onClick={closeMenu}
            className={activeSection === "process" ? "active" : ""}
          >
            Process
          </a>

          <a
            href="#faq"
            onClick={closeMenu}
            className={activeSection === "faq" ? "active" : ""}
          >
            FAQ
          </a>

          <a
            href="#contact-form"
            onClick={closeMenu}
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>


          {/* Mobile CTA */}
          <a
            href="#contact-form"
            className="mobile-cta"
            onClick={closeMenu}
          >
            Launch Your Idea ↗
          </a>

        </nav>


        {/* Desktop CTA */}
        <a
          href="#contact-form"
          className="nav-cta"
          onClick={closeMenu}
        >
          Launch Your Idea <span>↗</span>
        </a>


        {/* Mobile Menu Button */}
        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
}

export default Navbar;