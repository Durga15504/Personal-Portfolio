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
          <h3>Technical Support Personnel</h3>
          <h4>National Remote Sensing Centre (NRSC), ISRO – Shadnagar</h4>
          <span className="duration">December 2025 – Present</span>

          <ul>
            <li>
              Engineered Python automation scripts using GDAL, GeoPandas, PyQt6, and QGIS to streamline raster/vector processing and GeoServer REST API publishing, cutting manual deployment time by ~75%.
            </li>
            <li>
              Managed spatial schemas, CRUD operations, CRS checks (EPSG:4326 / 3857), and geometry/attribute validation across PostgreSQL/PostGIS production databases.
            </li>
            <li>
              Configured GeoServer map layers, SLD styles, and batch publishing workflows for large-scale raster and vector geospatial datasets.
            </li>
            <li>
              Monitored and troubleshot high-availability production GIS workflows for national governance platforms (MGNREGA, WDC, WBIS, and Yuktdhara), maintaining 99%+ workflow uptime.
            </li>
          </ul>

          <div className="tech-stack">
            <span>Python</span>
            <span>GDAL</span>
            <span>GeoPandas</span>
            <span>PyQt6</span>
            <span>PostgreSQL / PostGIS</span>
            <span>GeoServer</span>
            <span>QGIS</span>
            <span>React.js</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
