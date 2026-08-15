function Stats() {
  const stats = [
    {
      number: "50+",
      label: "Projects Delivered",
    },
    {
      number: "25+",
      label: "Happy Clients",
    },
    {
      number: "5+",
      label: "Years Experience",
    },
    {
      number: "99%",
      label: "Client Satisfaction",
    },
  ];

  return (
    <section className="stats-section">
      <div className="container stats-container">
        {stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <strong>{stat.number}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;