
import { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:syamildh03@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">LET'S CONNECT</p>
          <h2 className="section-title">
            Get In <span>Touch.</span>
          </h2>
          <p className="contact-description">
            Have a project idea, collaboration opportunity, or just want to
            connect? Feel free to reach out.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-details"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-detail-card">
              <span className="contact-icon">@</span>
              <div>
                <span>Email</span>
                <a href="mailto:syamildh03@gmail.com">
                  syamildh03@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail-card">
              <span className="contact-icon">⌘</span>
              <div>
                <span>GitHub</span>
                <a
                  href="https://github.com/syamildh03-cmd"
                  target="_blank"
                  rel="noreferrer"
                >
                  syamildh03-cmd ↗
                </a>
              </div>
            </div>

            <div className="contact-detail-card">
              <span className="contact-icon">in</span>
              <div>
                <span>LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/syamil-dhiyaul-haq-852412411/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="contact-detail-card">
              <span className="contact-icon">⌖</span>
              <div>
                <span>Location</span>
                <p>Bandung, Indonesia</p>
              </div>
            </div>

            <div className="contact-social-note">
              OPEN TO LEARNING & COLLABORATION
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Send Me a Message</h3>
            <p>Fill in the form below to start a conversation.</p>

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>

            {submitted && (
              <p className="contact-success">
                Your email application should open with the message prepared.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
