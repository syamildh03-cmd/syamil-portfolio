
import { motion } from "framer-motion";
import profilePhoto from "../assets/profile.jpeg";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-image-frame">
            <img
              src={profilePhoto}
              alt="Syamil Dhiyaul Haq"
              className="about-profile-image"
            />
          </div>

          <div className="about-decoration">
            INFORMATICS ENGINEERING
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">GET TO KNOW ME</p>

          <h2 className="section-title">
            About <span>Myself.</span>
          </h2>

          <p className="about-description">
            I'm Syamil Dhiyaul Haq, an Informatics Engineering student
            at UIN Sunan Gunung Djati Bandung, Indonesia. I have a strong
            interest in cybersecurity, software development, and
            database technologies. I enjoy exploring how technology
            works, developing digital solutions, and continuously
            expanding my technical knowledge. My journey in technology
            is driven by curiosity, continuous learning, and the ambition
            to become a cybersecurity professional who contributes to
            building a safer digital environment.
          </p>

          <div className="about-cards">
            <div className="about-info-card">
              <span className="about-card-icon">⌘</span>
              <div>
                <h3>Education</h3>
                <p>UIN Sunan Gunung Djati Bandung</p>
                <span>Informatics Engineering</span>
              </div>
            </div>

            <div className="about-info-card">
              <span className="about-card-icon">◈</span>
              <div>
                <h3>Career Focus</h3>
                <p>Cybersecurity</p>
                <span>Exploring Digital Security</span>
              </div>
            </div>
          </div>

          <div className="about-bottom">
            <span>BASED IN BANDUNG, INDONESIA</span>
            <span>01 / ABOUT</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
