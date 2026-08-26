import "./Experience.css";
import { FaBriefcase } from "react-icons/fa";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-title">
        <p>My Journey</p>
        <h2>Experience</h2>
      </div>

      <div className="experience-card">

        <div className="experience-icon">
          <FaBriefcase />
        </div>

        <div className="experience-content">

          <h3>Technical Support Personnel (Contract)</h3>
          <h4>NRSC (ISRO)</h4>
          <span className="duration"> December 2025 – Present </span>

          <ul>
            <li>Monitor and maintain automated schedulers supporting government web applications.</li>
            <li>Perform PostgreSQL database operations to ensure data accuracy and consistency.</li>
            <li>Troubleshoot production issues and provide technical support for MGNREGA, WDC, and WBIS projects.</li>
            <li>Validate and update geospatial datasets used in government information systems.</li>
            <li>Collaborate with cross-functional teams to ensure smooth system operations.</li>
          </ul>

          <div className="tech-stack">
            <span>React</span>
            <span>PostgreSQL</span>
            <span>SQL</span>
            <span>Git</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;