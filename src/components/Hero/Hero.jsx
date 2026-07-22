import "./Hero.css";
import profile from "../../assets/profile.png";
import resume from "../../assets/resume.pdf";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <span className="hero-badge">
          Available for Frontend Developer Opportunities
        </span>
        
        <p>Hello, I'm</p>
        <h1> Durga Bhavani </h1>

        <h2>Frontend Developer</h2>

        <p className="hero-description">
          Frontend Developer with a strong foundation in HTML, CSS, React.js, JavaScript, and responsive web development. Currently working at NRSC (ISRO), while actively building modern web applications and seeking opportunities to contribute as a Software Developer.
        </p>

        <div className="tech-badges">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>Bootstrap</span>
          <span>PostgreSQL</span>
        </div>

        <div className="hero-buttons">

          <a
            href={resume}
            download
            className="primary-btn"
          >
            <FaDownload />
            Resume
          </a>

          <a
            href="#projects"
            className="secondary-btn"
          >
            View Projects
            <FaArrowRight />
          </a>

        </div>

        <div className="social-icons">

          <a
            href="https://github.com/Durga15504"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/durga-bhavani-kolla-0b93a131b/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:durgabhavanikolla7@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>

        <div className="image-card">
          <img
            src={profile}
            alt="Durga Bhavani"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;