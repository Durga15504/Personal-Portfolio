import "./Navbar.css";

import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => {
    sections.forEach((section) => observer.unobserve(section));
  };
}, []);

  return (
    <nav className="navbar">
      <a href="#home" className="logo"> Durga Bhavani </a>
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li><a href="#about" className={activeSection === "about" ? "active" : ""} onClick={() => setMenuOpen(false)} >
          About </a>
        </li>
        <li> <a href="#skills" className={activeSection === "skills" ? "active" : ""} onClick={() => setMenuOpen(false)}>
          Skills</a> </li>
        <li> <a href="#experience" className={activeSection === "experience" ? "active" : ""} onClick={() => setMenuOpen(false)}>Experience</a> </li>
        <li> <a href="#education" className={activeSection === "education" ? "active" : ""} onClick={() => setMenuOpen(false)}>Education</a> </li>
        <li> <a href="#projects" className={activeSection === "projects" ? "active" : ""} onClick={() => setMenuOpen(false)}>Projects</a> </li>
        <li> <a href="#certifications" className={activeSection === "certifications" ? "active" : ""} onClick={() => setMenuOpen(false)}>Certifications</a> </li>
        <li> <a href="#contact" className={activeSection === "contact" ? "active" : ""} onClick={() => setMenuOpen(false)}>Contact</a> </li>

      </ul>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)} > 
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </nav>
  );
}

export default Navbar;