function Pro() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      text: "We understand your business, audience and goals.",
    },
    {
      number: "02",
      title: "Define",
      text: "We create a clear strategy and roadmap for the project.",
    },
    {
      number: "03",
      title: "Design",
      text: "We turn ideas into intuitive and engaging experiences.",
    },
    {
      number: "04",
      title: "Develop",
      text: "Our engineers build fast, secure and scalable solutions.",
    },
    {
      number: "05",
      title: "Launch",
      text: "We test, deploy and help your product grow continuously.",
    },
  ];

  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="process-header">
          <div className="section-label">
            <span></span>
            HOW WE WORK
          </div>

          <h2>
            From idea to
            <span> impact.</span>
          </h2>
        </div>

        <div className="process-line"></div>

        <div className="process-grid">
          {steps.map((step) => (
            <div className="process-step" key={step.number}>
              <div className="process-number">{step.number}</div>

              <h3>{step.title}</h3>

              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pro;