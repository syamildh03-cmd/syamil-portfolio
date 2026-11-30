
import { motion } from "framer-motion";

const certificates = [
  {
    title: "Introduction to Cybersecurity",
    provider: "Cisco Networking Academy",
    date: "Completion date not listed",
    code: "CISCO",
    number: "01",
  },
  {
    title: "CCNA: Introduction to Networks",
    provider: "Cisco Networking Academy",
    date: "Completion date not listed",
    code: "CCNA",
    number: "02",
  },
  {
    title: "Linux Essentials",
    provider: "Cisco Networking Academy & NDG",
    date: "Completion date not listed",
    code: "LINUX",
    number: "03",
  },
  {
    title: "Certified LLM Security Professional",
    provider: "Red Team Leaders",
    date: "November 26, 2026",
    code: "CLLMSP",
    number: "04",
  },
  {
    title: "Certified Cybersecurity Educator Professional",
    provider: "Red Team Leaders",
    date: "October 29, 2026",
    code: "CCEP",
    number: "05",
  },
  {
    title: "Foundations of Log Analysis for Cyber Defense",
    provider: "Red Team Leaders",
    date: "October 31, 2026",
    code: "LOG",
    number: "06",
  },
  {
    title: "Database Programming with SQL – English",
    provider: "Oracle Academy",
    date: "October 19, 2026",
    code: "ORACLE",
    number: "07",
  },
];

function Certifications() {
  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">LEARNING & ACHIEVEMENTS</p>

          <h2 className="section-title">
            My <span>Certifications.</span>
          </h2>

          <p className="certificates-description">
            Professional learning achievements that reflect my continuous
            growth in cybersecurity, networking, Linux, and database technologies.
          </p>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="certificate-card"
              key={certificate.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -7 }}
            >
              <div className="certificate-top">
                <span className="certificate-number">
                  CERTIFICATE / {certificate.number}
                </span>
                <span className="certificate-symbol">✦</span>
              </div>

              <div className="certificate-code">
                {certificate.code}
              </div>

              <div className="certificate-info">
                <p className="certificate-provider">
                  {certificate.provider}
                </p>

                <h3>{certificate.title}</h3>

                <p className="certificate-date">
                  {certificate.date}
                </p>
              </div>

              <div className="certificate-bottom">
                <span>LEARNING ACHIEVEMENT</span>
                <span className="certificate-arrow">↗</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
