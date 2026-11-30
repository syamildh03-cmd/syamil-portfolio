
import { motion } from "framer-motion";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Tech Stack", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              SY<span>.</span>
            </a>

            <h3>Syamil Dhiyaul Haq</h3>

            <p>
              Informatics Engineering Student passionate about
              cybersecurity, software development, and technology.
            </p>
          </div>

          <div className="footer-navigation">
            <h4>QUICK LINKS</h4>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <a key={link.name} href={link.href}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-social">
            <h4>CONNECT WITH ME</h4>

            <a
              href="https://github.com/syamildh03-cmd"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/syamil-dhiyaul-haq-852412411/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://www.instagram.com/ssyammdh_?dmpr=ZjMyZGkxcHJ4Yno5&utm_source=qr"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>

            <a href="mailto:syamildh03@gmail.com">
              Email ↗
            </a>
          </div>
        </motion.div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Syamil Dhiyaul Haq. All rights reserved.
          </p>

          <a href="#home">
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
