import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import portfolioImg from "../../assets/portfolio.png";
import LiveLocationImg from "../../assets/LiveLocation.png";

const projects = [
  {
    title: "Personal Portfolio",
    image: portfolioImg,
    description:
      "A modern personal portfolio built with React.js featuring smooth animations, responsive design, Framer Motion, glassmorphism UI, reusable components, and optimized performance.",
    tech: ["React.js", "JavaScript", "Framer Motion", "CSS3"],
    github: "#",
    demo: "#",
  },

  {
    title: "Live Location Tracker",
    image: LiveLocationImg,
    description:
      "A modern React application that detects live GPS location, supports worldwide city search, reverse geocoding, and interactive mapping using React Leaflet and OpenStreetMap.",
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "CSS3",
      "React Leaflet",
      "OpenStreetMap API",
      "Geolocation API",
      "React Toastify",
    ],
    github:
      "https://github.com/Durga15504/React-Live-Location-Tracker.git",
    demo:
      "https://react-live-location-tracker.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
          >

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}

              </div>

              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </motion.article>

        ))}

      </div>

    </section>
  );
}

export default Projects;