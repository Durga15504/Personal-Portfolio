import "./Skills.css";
import { motion } from "framer-motion";

const geospatial = [
  "QGIS",
  "GeoServer",
  "GDAL",
  "Rasterio",
  "GeoPandas",
  "Shapely",
  "EPSG:4326 / 3857",
  "Raster & Vector Processing",
];

const languagesAndWeb = [
  "Python",
  "JavaScript (ES6+)",
  "React.js",
  "Leaflet.js",
  "SQL",
  "HTML5 & CSS3",
];

const backendAndApis = [
  "FastAPI",
  "GeoServer REST API",
  "REST APIs",
  "PyQt6",
];

const database = [
  "PostgreSQL",
  "PostGIS",
  "MySQL",
];

const tools = [
  "Git",
  "GitHub",
  "Postman",
  "Vercel",
  "VS Code",
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Technical Skills
      </motion.h2>

      <div className="skills-wrapper">
        <SkillCategory title="Geospatial & GIS" skills={geospatial} />
        <SkillCategory title="Programming & Web GIS" skills={languagesAndWeb} />
        <SkillCategory title="Backend, Desktop & APIs" skills={backendAndApis} />
        <SkillCategory title="Databases" skills={database} />
        <SkillCategory title="Tools & Deployment" skills={tools} />
      </div>
    </section>
  );
}

function SkillCategory({ title, skills }) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <h3>{title}</h3>

      <div className="skill-list">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default Skills;
