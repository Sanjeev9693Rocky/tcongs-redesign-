function WhyChooseUs() {
  const features = [
    {
      number: "01",
      title: "Strategy First",
      description:
        "We understand your business before writing a single line of code.",
    },
    {
      number: "02",
      title: "Design Driven",
      description:
        "Every interface is designed around clarity, usability and conversion.",
    },
    {
      number: "03",
      title: "Built to Scale",
      description:
        "Our technology choices are made with your future growth in mind.",
    },
    {
      number: "04",
      title: "Always Connected",
      description:
        "Clear communication and continuous support throughout the journey.",
    },
  ];

  return (
    <section className="section why-section">
      <div className="container">
        <div className="why-layout">
          <div className="why-heading">
            <div className="section-label">
              <span></span>
              WHY TCONGS
            </div>

            <h2>
              More than
              <br />
              <span>just technology.</span>
            </h2>

            <p>
              Great digital products are not only about code. They are about
              understanding people, solving problems and creating measurable
              value.
            </p>

            <a href="#contact" className="primary-btn">
              Let's Work Together <span>↗</span>
            </a>
          </div>

          <div className="why-list">
            {features.map((feature) => (
              <div className="why-item" key={feature.number}>
                <span className="why-number">{feature.number}</span>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

                <span className="why-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;