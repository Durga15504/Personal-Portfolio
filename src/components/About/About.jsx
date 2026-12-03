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
          <h3>GIS Developer</h3>

          <p>
            I am a GIS Developer and Geospatial Software Engineer with a B.Tech in Artificial Intelligence & Machine Learning (8.59 CGPA) and hands-on experience at the National Remote Sensing Centre (NRSC), ISRO.
            I specialize in automating large-scale raster and vector workflows, managing PostgreSQL/PostGIS spatial databases, and publishing geospatial services through GeoServer REST APIs.
          </p>
          
          <p>
            Alongside backend geospatial engineering, I build responsive, interactive web mapping interfaces using React.js and Leaflet.
            My work bridges heavy spatial data processing with clean, accessible web applications—supporting national platforms like Bhuvan, MGNREGA, and Yuktdhara.
          </p>
        </div>

        {/* Right */}
        <div className="about-card">
          <div className="info-item">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <span>Vijayawada / Hyderabad, India</span>
            </div>
          </div>

          <div className="info-item">
            <FaGraduationCap />
            <div>
              <h4>Education</h4>
              <span>B.Tech (AI & ML) – 8.59 CGPA</span>
            </div>
          </div>

          <div className="info-item">
            <FaBriefcase />
            <div>
              <h4>Current Role</h4>
              <span>GIS Developer (Technical Support) – NRSC, ISRO</span>
            </div>
          </div>

          <div className="info-item">
            <FaBullseye />
            <div>
              <h4>Career Goal</h4>
              <span>GIS Developer / Geospatial Software Engineer</span>
            </div>
          </div>
        </div>
      </div>

      <div className="highlights">
        <div className="highlight">
          <FaCheckCircle />
          GIS Workflow Automation
        </div>

        <div className="highlight">
          <FaCheckCircle />
          Satellite Imagery Processing
        </div>

        <div className="highlight">
          <FaCheckCircle />
          PostgreSQL / PostGIS
        </div>

        <div className="highlight">
          <FaCheckCircle />
          GeoServer & REST APIs
        </div>

        <div className="highlight">
          <FaCheckCircle />
          React.js & Leaflet Web GIS
        </div>

        <div className="highlight">
          <FaCheckCircle />
          Python (GDAL, PyQt6)
        </div>
      </div>
    </section>
  );
}

export default About;
