import { useState } from "react";

function FAQ() {
  const [open, setOpen] = useState(0);

  const questions = [
    {
      question: "What services does TCONGS Infotech provide?",
      answer:
        "We provide web development, mobile app development, UI/UX design, e-commerce development, digital marketing and custom business technology solutions.",
    },
    {
      question: "How do we start a project with TCONGS?",
      answer:
        "Simply get in touch with our team and share your idea, business requirements or project goals. We will discuss your needs and suggest the right approach.",
    },
    {
      question: "Can you work with an existing website or application?",
      answer:
        "Yes. We can improve, redesign, maintain or scale existing digital products depending on your requirements.",
    },
    {
      question: "Do you provide support after project delivery?",
      answer:
        "Yes. We believe in long-term partnerships and can provide maintenance, improvements and technical support after launch.",
    },
  ];

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-container">
        <div className="faq-heading">
          <div className="section-label">
            <span></span>
            FAQ
          </div>

          <h2>
            Questions?
            <br />
            <span>We've got answers.</span>
          </h2>

          <p>
            Can't find what you're looking for? Talk to our team directly.
          </p>

          <a href="#contact" className="text-link">
            Contact us <span>↗</span>
          </a>
        </div>

        <div className="faq-list">
          {questions.map((item, index) => (
            <div
              className={`faq-item ${open === index ? "open" : ""}`}
              key={item.question}
            >
              <button
                className="faq-question"
                onClick={() => setOpen(open === index ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon">
                  {open === index ? "−" : "+"}
                </span>
              </button>

              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;