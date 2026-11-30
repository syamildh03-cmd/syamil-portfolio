
import { motion } from "framer-motion";
import profilePhoto from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <p className="hero-greeting">
            <span className="status-dot" />
            AVAILABLE FOR LEARNING & COLLABORATION
          </p>

          <p className="hero-intro">Hello, I'm</p>

          <h1 className="hero-name">
            Syamil Dhiyaul<span> Haq.</span>
          </h1>

          <h2 className="hero-role">
            Informatics Engineering Student
          </h2>

          <p className="hero-description">
            Passionate about cybersecurity, software development, and
            emerging technologies. Exploring the intersection of
            technology and security to build smarter, safer, and more
            meaningful digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/syamildh03-cmd" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/syamil-dhiyaul-haq-852412411/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="hero-image-frame">
            <img
              src={profilePhoto}
              alt="Syamil Dhiyaul Haq"
              className="hero-profile-image"
            />
          </div>

          <div className="hero-floating-card">
            <span className="security-icon">◈</span>
            <div>
              <strong>Cybersecurity</strong>
              <span>My Career Focus</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </a>
    </section>
  );
}

export default Hero;
