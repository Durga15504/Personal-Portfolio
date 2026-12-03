import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import portfolioImg from "../../assets/portfolio.png";
import LiveLocationImg from "../../assets/LiveLocation.png";

const projects = [
    {
    title: "India-Wide Satellite Imagery Processing & Mosaicking (ESRI – Bhuvan)",
    image: portfolioImg,
    description: "Built an automated Python pipeline (GDAL, Rasterio, GeoPandas, Shapely) that partitions India-wide shapefile boundaries into 2-degree spatial blocks (EPSG:4326), acquires 38,000–41,000+ WMTS satellite tiles per block, and stitches georeferenced GeoTIFF mosaics ranging from 235 GB to 640+ GB.",
    tech: ["Python", "GDAL", "Rasterio", "GeoPandas", "Shapely", "WMTS", "EPSG:4326", "QGIS"],
    github: "https://github.com",
    demo: ""
  },
    {
    title: "Automated GIS Layer Publishing & Database Integration (PRAGATI – Bhuvan)",
    image: portfolioImg,
    description: "Engineered a standalone Python/PyQt6 desktop tool integrated with PostgreSQL/PostGIS and GeoServer REST APIs to automate shapefile validation, CRS checks (EPSG:4326/3857), SLD styling (Point/Line/Polygon), PDF–shapefile matching, and batch publishing—cutting project deployment time by ~75% (from 30–40 min to 7–10 min).",
    tech: ["Python", "PyQt6", "GeoServer REST API", "PostgreSQL", "PostGIS", "QGIS"],
    github: "https://github.com",
    demo: ""
  },


  {
    title: "Personal Portfolio",
    image: portfolioImg,
    description: "Designed and developed a responsive portfolio website using React.js to showcase projects, technical skills, certifications, and professional experience. Implemented smooth animations with Framer Motion and optimized the application for performance and mobile devices.",
    tech: ["React.js", "JavaScript", "Framer Motion", "CSS3", "Vite"],
    github: "https://github.com/Durga15504/Personal-Portfolio.git",
    demo: "https://react-personal-portfolio-ivory.vercel.app/",
  },

  {
    title: "React Live Location Tracker",
    image: LiveLocationImg,
    description: "Built a real-time location tracking application using the Geolocation API and Leaflet.js to display the user's live position on an interactive map. Integrated browser APIs with React Hooks while ensuring responsive UI and efficient state management.",
    tech: [ "React.js", "JavaScript", "Leaflet.js", "CSS3",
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

      <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }} viewport={{ once: true }} > 
        Featured Projects 
      </motion.h2>

      <div className="project-grid">

        {projects.map((project, index) => (

          <motion.article key={project.title} className="project-card" initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }} >

            <div className="project-image">
              <img src={project.image} alt={project.title} loading="lazy" />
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
                <a href={project.github} target="_blank" rel="noreferrer" > <FaGithub /> GitHub </a>
                <a href={project.demo} target="_blank" rel="noreferrer" > <FaExternalLinkAlt /> Live Demo </a>
              </div>

            </div>

          </motion.article>

        ))}

      </div>

    </section>
  );
}

export default Projects;
