import "./Skills.css";
import { motion } from "framer-motion";

const frontend = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "Bootstrap",
  "React.js",
  "Responsive Design",
];

const backend = [
  "REST API",
  "Node.js",
  "Express.js",
];

const database = [
  "PostgreSQL",
  "MySQL",
];

const tools = [
  "Git",
  "GitHub",
  "VS Code",
  "Vite",
  "Postman",
];

const others = ["Framer Motion", "Leaflet.js"]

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
        <SkillCategory title="Frontend" skills={frontend} />
        <SkillCategory title="Backend" skills={backend} />
        <SkillCategory title="Database" skills={database} />
        <SkillCategory title="Tools" skills={tools} />
        <SkillCategory title="Others" skills={others} />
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