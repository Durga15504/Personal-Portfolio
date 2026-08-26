import "./Certifications.css";
import { FaAward } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "UI and UX Developer",
    issuer: "L&T EduTech",
    duration: "02 Nov 2023 - 31 Mar 2024",
    link: "https://drive.google.com/file/d/14hx-A0cxjmH8Q3sfRN6B9pclYF0P90M4/view"
  },
  {
    title: "MongoDB Essentials",
    issuer: "L&T EduTech",
    duration: "11 Apr 2024 - 31 Aug 2024",
    link: "https://drive.google.com/file/d/1lqNKqh0GmgMizaCTP-FBwoISbhm5UTEh/view"
  },
  {
    title: "Node.js - The Complete Guide",
    issuer: "L&T EduTech",
    duration: "29 Aug 2024 - 31 Dec 2024",
    link: "https://drive.google.com/file/d/1VxuHPfvdKdUXQ0p7NBu7QseF830_Fzf2/view"
  },
  {
    title: "Testing and Deployment",
    issuer: "L&T EduTech",
    duration: "07 Feb 2025 - 15 May 2025",
    link: "https://drive.google.com/file/d/1xBTtc1Q041AZDBZjSLdQftSlJEf86XhM/view"
  },
  {
    title: "Python Full-Stack Development",
    issuer: "10000 Coders",
    duration: "Jun 2025 - Dec 2025",
    link: "https://drive.google.com/file/d/1tic9PXL_dMJK8LJeYAOpqadllFy2XcCB/view"
  }
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">

      <h2 className="section-title"> Certifications </h2>

      <p className="section-subtitle">
        Professional certifications that enhanced my frontend development, programming, and software engineering skills.
      </p>

      <div className="certificate-grid">
        {certifications.map((item, index) => (
          <motion.div key={index} className="certificate-card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} >
            
            <div className="certificate-icon"> <FaAward /> </div> 
            
            <h3>{item.title}</h3> 
            <p>{item.issuer}</p>
            <span>{item.duration}</span>
            
            <a href={item.link} target="_blank" rel="noreferrer"> View Certificate <FaExternalLinkAlt /> </a>
            
          </motion.div>
        ))}

      </div>

    </section>
  );
}

export default Certifications;