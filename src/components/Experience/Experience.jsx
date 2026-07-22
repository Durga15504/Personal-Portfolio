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

          <span className="duration">
            Dec 2025 – Present
          </span>

          <h3>Technical Support Personnel</h3>

          <h4>NRSC (ISRO)</h4>

          <ul>

            <li>
              Monitored production web applications for
              ministry-level projects.
            </li>

            <li>
              Performed PostgreSQL CRUD operations
              and database validation.
            </li>

            <li>
              Monitored schedulers and resolved
              production support issues.
            </li>

            <li>
              Worked on WDC, WBIS, MGNREGA
              and Yuktdhara applications.
            </li>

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