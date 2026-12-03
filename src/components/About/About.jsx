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

          <p>I am a GIS Developer and Geospatial Software Engineer with a B.Tech in Artificial Intelligence & Machine Learning (8.59 CGPA) and hands-on experience at the National Remote Sensing Centre (NRSC), ISRO.
            I specialize in automating large-scale raster and vector workflows, managing PostgreSQL/PostGIS spatial databases, and publishing geospatial services through GeoServer REST APIs.</p>
          
          <p>Alongside backend geospatial engineering, I build responsive, interactive web mapping interfaces using React.js and Leaflet.
            My work bridges heavy spatial data processing with clean, accessible web applications—supporting national platforms like Bhuvan, MGNREGA, and Yuktdhara.</p>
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
