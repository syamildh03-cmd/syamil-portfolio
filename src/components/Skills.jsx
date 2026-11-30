
import { motion } from "framer-motion";

const skills = [
  { name: "Python", category: "Programming Language", level: "Intermediate", symbol: "Py" },
  { name: "Java", category: "Programming Language", level: "Intermediate", symbol: "Ja" },
  { name: "Kotlin", category: "Programming Language", level: "Intermediate", symbol: "Kt" },
  { name: "HTML & CSS", category: "Web Development", level: "Basic", symbol: "H/C" },
  { name: "JavaScript", category: "Programming Language", level: "Basic", symbol: "JS" },
  { name: "React", category: "Frontend Development", level: "Basic", symbol: "Re" },
  { name: "SQL & Database", category: "Database", level: "Intermediate", symbol: "DB" },
  { name: "Git & GitHub", category: "Development Tools", level: "Intermediate", symbol: "Git" },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">MY TECHNICAL BACKGROUND</p>
          <h2 className="section-title">
            Tech <span>Stack.</span>
          </h2>
          <p className="skills-description">
            Technologies and tools I use to explore, learn, and build digital solutions.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="skill-card-top">
                <div className="skill-symbol">{skill.symbol}</div>
                <span className={`skill-level ${skill.level === "Intermediate" ? "level-intermediate" : "level-basic"}`}>
                  {skill.level}
                </span>
              </div>

              <h3>{skill.name}</h3>
              <p>{skill.category}</p>

              <div className="skill-card-line" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
