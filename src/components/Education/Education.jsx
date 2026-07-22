import "./Education.css";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  const educationData = [
    {
      title: "B.Tech in Artificial Intelligence & Machine Learning",
      college: "Sri Venkateswara College of Engineering & Technology",
      location: "Chittoor, Andhra Pradesh",
      duration: "2021 – 2025",
      grade: "CGPA: 8.59 / 10",
    },
    {
      title: "Intermediate (MPC)",
      college: "Sri Chaitanya Junior College",
      location: "Vijayawada, Andhra Pradesh",
      duration: "2019 – 2021",
      grade: "Percentage: 78%",
    },
    {
      title: "Secondary School (SSC)",
      college: "Sri Chaitanya Techno School",
      location: "Vijayawada, Andhra Pradesh",
      duration: "2018 – 2019",
      grade: "CGPA: 9.8 / 10",
    },
  ];

  return (
    <section className="education" id="education">

      <div className="section-title">
        <p>My Academic Journey</p>
        <h2>Education</h2>
      </div>

      <div className="education-container">

        {educationData.map((item, index) => (
          <div className="education-card" key={index} >
            <div className="education-icon">
              <FaGraduationCap />
            </div>

            <div className="education-content">
              <span className="education-duration"> {item.duration} </span>
              <h3>{item.title}</h3>
              <h4>{item.college}</h4>
              <p className="location">{item.location}</p>
              {item.grade && ( <p className="grade">{item.grade}</p> )}
            </div>
            
          </div>
        ))}

      </div>

    </section>
  );
}

export default Education;