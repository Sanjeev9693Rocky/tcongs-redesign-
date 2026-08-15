function Services() {
  const services = [
    {
      number: "01",
      icon: "◈",
      title: "Web Development",
      description:
        "High-performance websites and web applications built around your business goals.",
      tags: ["React", "Next.js", "Node.js"],
    },
    {
      number: "02",
      icon: "⌁",
      title: "App Development",
      description:
        "Powerful mobile experiences designed to connect your customers with your brand.",
      tags: ["iOS", "Android", "Cross-platform"],
    },
    {
      number: "03",
      icon: "✦",
      title: "UI / UX Design",
      description:
        "Simple, engaging and conversion-focused interfaces that people love to use.",
      tags: ["Research", "Design", "Prototype"],
    },
    {
      number: "04",
      icon: "◎",
      title: "Digital Marketing",
      description:
        "Data-driven marketing strategies that help your business reach the right audience.",
      tags: ["SEO", "Social", "Growth"],
    },
    {
      number: "05",
      icon: "▱",
      title: "E-Commerce",
      description:
        "Conversion-focused online stores designed for seamless shopping experiences.",
      tags: ["Storefront", "Payments", "Analytics"],
    },
    {
      number: "06",
      icon: "↗",
      title: "Business Solutions",
      description:
        "Custom digital solutions designed to simplify operations and accelerate growth.",
      tags: ["Automation", "Cloud", "Integration"],
    },
  ];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="services-heading">
          <div>
            <div className="section-label">
              <span></span>
              WHAT WE DO
            </div>

            <h2>
              Digital solutions
              <br />
              <span>built to perform.</span>
            </h2>
          </div>

          <p>
            From your first idea to a fully scalable product, our team brings
            together strategy, creativity and technology.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="service-arrow">↗</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;