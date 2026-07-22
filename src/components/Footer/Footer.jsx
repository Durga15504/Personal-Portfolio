import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <h2>Durga Bhavani</h2>

      <p> Frontend Developer passionate about building modern, responsive, and user-friendly web applications using React.js. </p>

      <div className="footer-social">

        <a href="https://github.com/Durga15504" target="_blank" rel="noreferrer" aria-label="GitHub" >
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/durga-bhavani-kolla-0b93a131b/" target="_blank" rel="noreferrer" aria-label="LinkedIn" >
          <FaLinkedin />
        </a>

        <a href="mailto:durgabhavanikolla7@gmail.com" aria-label="Email" >
          <FaEnvelope />
        </a>

      </div>

      <div className="footer-bottom">
        <p> © {year} Durga Bhavani. Built with React.js & Framer Motion. </p>
      </div>

    </footer>
  );
}

export default Footer;