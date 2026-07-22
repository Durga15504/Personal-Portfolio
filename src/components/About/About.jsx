import "./About.css";

import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaBullseye,
  FaCheckCircle,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="section-title">
        <span>Get To Know</span>
        <h2>About Me</h2>
      </div>

      <div className="about-container">
        {/* Left */}
        <div className="about-content">
          <h3>Frontend Developer</h3>

          <p>
            I'm a Frontend Developer passionate about building modern,
            responsive, and user-friendly web applications using React.js,
            JavaScript, HTML, and CSS.
          </p>

          <p>
            Currently, I work as a <strong>Technical Support Personnel</strong> at
            <strong> NRSC (ISRO)</strong>, where I support production web
            applications, monitor workflows, perform PostgreSQL database
            operations, and collaborate with developers to ensure reliable
            application performance.
          </p>

          <p>
            Outside of my professional role, I continuously improve my frontend
            skills by building real-world React projects and learning modern web
            technologies. I'm actively seeking opportunities as a Frontend
            Developer where I can contribute, learn, and grow.
          </p>
        </div>

        {/* Right */}
        <div className="about-card">
          <div className="info-item">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <span>Vijayawada, Andhra Pradesh</span>
            </div>
          </div>

          <div className="info-item">
            <FaGraduationCap />
            <div>
              <h4>Education</h4>
              <span>B.Tech (AI & ML)</span>
            </div>
          </div>

          <div className="info-item">
            <FaBriefcase />
            <div>
              <h4>Current Role</h4>
              <span>Technical Support Personnel - NRSC (ISRO)</span>
            </div>
          </div>

          <div className="info-item">
            <FaBullseye />
            <div>
              <h4>Career Goal</h4>
              <span>Frontend Developer</span>
            </div>
          </div>
        </div>
      </div>

      <div className="highlights">
        <div className="highlight">
          <FaCheckCircle />
          React Development
        </div>

        <div className="highlight">
          <FaCheckCircle />
          Responsive Web Design
        </div>

        <div className="highlight">
          <FaCheckCircle />
          REST API Integration
        </div>

        <div className="highlight">
          <FaCheckCircle />
          PostgreSQL
        </div>

        <div className="highlight">
          <FaCheckCircle />
          Git & GitHub
        </div>

        <div className="highlight">
          <FaCheckCircle />
          Problem Solving
        </div>
      </div>
    </section>
  );
}

export default About;