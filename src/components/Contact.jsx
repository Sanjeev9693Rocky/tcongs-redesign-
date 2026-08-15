import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    answer: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.answer !== "4") {
      alert("Please enter the correct answer for verification.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-container">

        {/* Left Content */}
        <div className="contact-content">

          <div className="section-label">
            <span></span>
            CONTACT US
          </div>

          <h2>
            Let's Build Something
            <br />
            <span>You'll Be Proud Of</span>
          </h2>

          <p className="contact-intro">
            Have a project in mind? Whether you need a website, mobile app,
            or digital solution, our team is ready to turn your ideas into
            reality.
          </p>

          <div className="contact-points">

            <div className="contact-point">
              <div className="point-icon">✓</div>
              <div>
                <strong>Fast Response</strong>
                <p>You'll hear from us within one business day.</p>
              </div>
            </div>

            <div className="contact-point">
              <div className="point-icon">✓</div>
              <div>
                <strong>Understand Your Goals</strong>
                <p>We'll understand your goals and requirements.</p>
              </div>
            </div>

            <div className="contact-point">
              <div className="point-icon">✓</div>
              <div>
                <strong>Clear Proposal</strong>
                <p>You'll receive a clear proposal with pricing & timeline.</p>
              </div>
            </div>

          </div>

          <div className="contact-decoration">
            <div></div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form" id="contact-form">

          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>

              <h3>Thank You!</h3>

              <p>
                Your inquiry has been received. Our team will get back to
                you shortly.
              </p>

              <button
                className="contact-reset"
                onClick={() => setSubmitted(false)}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name*"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address*"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group phone-input">
                <span>🌐</span>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number*"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <textarea
                  name="project"
                  placeholder="Tell us about your project*"
                  value={formData.project}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="verification-box">

                <label>
                  Human Verification: 3 + 1 =
                </label>

                <input
                  type="number"
                  name="answer"
                  placeholder="Enter Sum*"
                  value={formData.answer}
                  onChange={handleChange}
                  required
                />

              </div>

              <button type="submit" className="submit-btn">
                Submit Inquiry
              </button>

              <div className="direct-contact">
                <p>
                  Prefer email instead? Feel free to contact us directly.
                </p>

                <a href="mailto:info@tcongsinfotech.com">
                  info@tcongsinfotech.com
                </a>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}

export default Contact;