import { useState } from "react";
import "./Expertise.css";

const expertiseData = [
  {
    number: "01",
    title: "Web Experiences",
    shortTitle: "High-performance websites",
    description:
      "We create fast, responsive and conversion-focused websites that turn your digital presence into a powerful business asset.",
    tags: ["React", "Next.js", "UI/UX", "SEO"],
  },
  {
    number: "02",
    title: "Mobile Products",
    shortTitle: "Apps people love to use",
    description:
      "From idea to launch, we design and develop intuitive mobile experiences that keep users engaged and businesses growing.",
    tags: ["Android", "iOS", "Flutter", "React Native"],
  },
  {
    number: "03",
    title: "Digital Growth",
    shortTitle: "Marketing built around results",
    description:
      "We combine creative strategy, performance marketing and analytics to help brands reach the right audience and scale.",
    tags: ["SEO", "Marketing", "Analytics", "Strategy"],
  },
  {
    number: "04",
    title: "AI & Automation",
    shortTitle: "Smarter systems for modern teams",
    description:
      "We help businesses automate repetitive workflows and integrate intelligent solutions that save time and improve productivity.",
    tags: ["AI", "Automation", "APIs", "Cloud"],
  },
];

function Expertise() {
  const [active, setActive] = useState(0);

  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-container">

        {/* Header */}
        <div className="expertise-header">

          <div className="expertise-label">
            WHAT WE BUILD
          </div>

          <h2>
            Digital experiences
            <br />
            <span>built to move businesses.</span>
          </h2>

          <p>
            We combine strategy, design and technology to create digital
            products that are beautiful, scalable and built around real
            business goals.
          </p>

        </div>


        {/* Cards */}
        <div className="expertise-list">

          {expertiseData.map((item, index) => (
            <div
              key={item.number}
              className={`expertise-card ${
                active === index ? "active" : ""
              }`}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
            >

              <div className="expertise-number">
                {item.number}
              </div>

              <div className="expertise-main">

                <div className="expertise-title-row">

                  <div>
                    <h3>{item.title}</h3>

                    <span>{item.shortTitle}</span>
                  </div>

                  <div className="expertise-arrow">
                    ↗
                  </div>

                </div>


                <div className="expertise-details">

                  <p>
                    {item.description}
                  </p>

                  <div className="expertise-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>


        {/* Bottom CTA */}
        <div className="expertise-bottom">

          <span>
            Have a project in mind?
          </span>

          <a href="#contact">
            Let's build it together
            <span>↗</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Expertise;