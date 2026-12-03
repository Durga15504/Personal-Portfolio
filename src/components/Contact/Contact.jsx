import emailjs from "@emailjs/browser";

import "./Contact.css";

import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
  from_name: "",
  from_email: "",
  message: "",
});

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState("");

const handleChange = (e) => {
  setFormData({
    ...formData, [e.target.name]: e.target.value,
  });
};

const sendEmail = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus("");

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.from_name,
        from_email: formData.from_email,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus("success");

setTimeout(() => {
  setStatus("");
}, 4000);

    setFormData({
      from_name: "",
      from_email: "",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("error");

setTimeout(() => {
  setStatus("");
}, 4000);
  }

  setLoading(false);
};


  return (
    <section className="contact" id="contact">

      <motion.h2
        initial={{ opacity:0, y:40 }}
        whileInView={{ opacity:1, y:0 }}
        transition={{ duration:.7 }}
        viewport={{ once:true }}
      >
        Let's Connect
      </motion.h2>

      <div className="contact-container">

        <motion.div
          className="contact-info"
          initial={{ opacity:0, x:-60 }}
          whileInView={{ opacity:1, x:0 }}
          transition={{ duration:.8 }}
          viewport={{ once:true }}
        >

          <h3>Let's Build Something Amazing</h3>
          <p>I'm currently open to Frontend Developer, React Developer, and Entry-Level Software Engineer opportunities. </p>
          <p>If you'd like to discuss a role, collaborate on a project, or simply connect, I'd be happy to hear from you.</p>

          <div className="info">
            <p> <FaEnvelope /> durgabhavanikolla7@gmail.com </p>
            <p> <FaPhoneAlt /> +91-7842602004 </p>
            <p> <FaMapMarkerAlt /> Vijayawada, Andhra Pradesh </p>
          </div>

          <div className="social-links">
            <a href="https://github.com/Durga15504" target="_blank" rel="noreferrer" > <FaGithub /> </a>
            <a href="https://www.linkedin.com/in/durga-bhavani-kolla-0b93a131b/" target="_blank" rel="noreferrer" > <FaLinkedin /> </a>
          </div>

        </motion.div>

        <motion.form className="contact-form" onSubmit={sendEmail}
          initial={{ opacity:0, x:60 }}
          whileInView={{ opacity:1, x:0 }}
          transition={{ duration:.8 }}
          viewport={{ once:true }} >

          <input
  type="text"
  name="from_name"
  placeholder="Your Name"
  value={formData.from_name}
  onChange={handleChange}
  required
/>
          <input
  type="email"
  name="from_email"
  placeholder="Email Address"
  value={formData.from_email}
  onChange={handleChange}
  required
/>
          <textarea
  rows="6"
  name="message"
  placeholder="Your Message"
  value={formData.message}
  onChange={handleChange}
  required
/>
          <button type="submit" disabled={loading}>
  {loading ? "Sending..." : "Send Message"}
</button>

{status === "success" && (
  <p className="success-message">
    ✅ Thank you! Your message has been sent successfully.
  </p>
)}

{status === "error" && (
  <p className="error-message">
    ❌ Something went wrong. Please try again.
  </p>
)}
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
