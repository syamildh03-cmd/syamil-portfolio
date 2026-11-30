
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "ProductHub",
    category: "Web Development",
    status: "Completed Project",
    description:
      "A product discovery platform featuring product browsing, detailed product views, wishlist management, and personal product notes.",
    technologies: ["React", "Vite", "JavaScript", "DummyJSON"],
    demo: "https://product-hub-kappa-murex.vercel.app",
    source: "https://github.com/syamildh03-cmd/ProductHub",
    number: "01",
  },
  {
    title: "MoodStudy",
    category: "Web Development",
    status: "Concept",
    description:
      "A study management concept designed to help organize learning activities, moods, and academic deadlines.",
    technologies: ["Web Development", "UI Design"],
    number: "02",
  },
  {
    title: "Face Recognition IoT",
    category: "IoT & Security",
    status: "Exploration",
    description:
      "An exploration of facial recognition technology and its potential application in an IoT-based security system.",
    technologies: ["IoT", "Face Recognition", "Security"],
    number: "03",
  },
  {
    title: "Study Flow",
    category: "Web Development",
    status: "Concept",
    description:
      "An academic workflow concept focused on organizing study activities and improving task management.",
    technologies: ["Web Development", "Productivity"],
    number: "04",
  },
  {
    title: "Database Project",
    category: "Database",
    status: "Learning Project",
    description:
      "Database learning projects exploring relational database structures, SQL queries, and data management.",
    technologies: ["SQL", "PostgreSQL", "Database"],
    number: "05",
  },
  {
    title: "HydroSense",
    category: "IoT & Security",
    status: "Group Project",
    description:
      "A group project exploring technology-based solutions in the field of water monitoring.",
    technologies: ["IoT", "Technology", "Team Project"],
    number: "06",
  },
];

const categories = [
  "All",
  "Web Development",
  "IoT & Security",
  "Database",
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">SELECTED WORK</p>

          <h2 className="section-title">
            Featured <span>Projects.</span>
          </h2>

          <p className="projects-description">
            A collection of projects, experiments, and ideas
            from my learning journey in technology.
          </p>
        </motion.div>

        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`project-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <div className="project-preview">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="project-preview-symbol">
                    {"</>"}
                  </div>

                  <span className="project-preview-label">
                    {project.category}
                  </span>
                </div>

                <div className="project-info">
                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3>{project.title}</h3>

                  <span className="project-status">
                    {project.status}
                  </span>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.demo && (
                      <a
                        className="project-link"
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <span>↗</span>
                      </a>
                    )}

                    {project.source && (
                      <a
                        className="project-link project-source-link"
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source Code <span>↗</span>
                      </a>
                    )}

                    {!project.demo && !project.source && (
                      <span className="project-link project-coming-soon">
                        Details Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
