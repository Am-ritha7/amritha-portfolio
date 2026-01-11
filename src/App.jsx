import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import emailjs from "@emailjs/browser";
import profileImg from "./assets/profile.jpeg";
import screenshot1 from "./assets/screenshot1 prjt 2026-01-11 212845.png";
import screenshot2 from "./assets/screenshot2 prjt.png";
import screenshot3 from "./assets/screenshot4 prjt.jpg";
import screenshot4 from "./assets/screenshot5 prjt.png";
import screenshot5 from "./assets/screenshot6 prjt.jpg";

import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  /* ================= THEME STATE ================= */
  const [theme, setTheme] = useState(
  localStorage.getItem("theme") || "dark"
);

useEffect(() => {
  if (theme === "light") {
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
  }
  localStorage.setItem("theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme(prev => (prev === "dark" ? "light" : "dark"));
};

  /* ================= AOS INIT ================= */
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  /* ================= EMAIL HANDLER ================= */
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_tmbuhl9",
      "template_q5x9vpd",
      e.target,
      "8P94t1e8aGCeRfaqj"
    ).then(
      () => {
        alert("Message sent successfully!");
        e.target.reset();
      },
      (error) => {
        alert("Failed to send message. Try again.");
        console.log(error);
      }
    );
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* ================= HERO ================= */}
      <section id="home" className="section hero">
        <div className="hero-content" data-aos="fade-up">
          <h1>Hi, I'm Amritha</h1>
          <p>MCA Graduate | Tech Support | Aspiring Software Developer</p>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section about">
        <div className="about-card" data-aos="fade-up">

          <div className="about-image">
            <img src={profileImg} alt="Amritha Profile" />
          </div>

          <div className="about-content">
            <h2>About Me</h2>
            <p>
              I am an MCA graduate from Kerala, India, with hands-on experience in
              technical support and a strong foundation in software development.
              I enjoy building clean, responsive, and user-friendly applications.
              <br /><br />
              Currently pursuing a certification in{" "}
              <strong>Ethical Hacking and Cybersecurity</strong>.
            </p>

            <a href="/Amritha_Resume.pdf" download className="resume-btn">
              📄 Download Resume
            </a>
          </div>

        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section skills">
        <h2 className="section-title" data-aos="fade-up">Skills</h2>

        <div className="skills-container">
          <div className="skills-card" data-aos="fade-right">
            <h3>Technical Skills</h3>
            <ul>
              <li>HTML, CSS, JavaScript</li>
              <li>React, Angular</li>
              <li>Python</li>
              <li>Java, C</li>
              <li>MySQL, PostgreSQL</li>
              <li>Git & GitHub</li>
            </ul>
          </div>

          <div className="skills-card" data-aos="fade-left">
            <h3>Cybersecurity Skills</h3>
            <ul>
              <li>Ethical Hacking</li>
              <li>Network Security</li>
              <li>Vulnerability Analysis</li>
              <li>Cyber Threat Awareness</li>
            </ul>
          </div>
        </div>
      </section>
      {/* ================= PROJECTS ================= */}
<section id="projects" className="section projects">
  <h2 className="section-title" data-aos="fade-up">
    My Projects
  </h2>

  <div className="projects-container">

    {/* Project 1 */}
    <div className="project-card" data-aos="fade-up">
      <img
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
        alt="E-Restaurant Project"
      />
      <div className="project-content">
        <h3>E-Restaurant</h3>
        <p>
          Full-stack restaurant application that allows customers to
          order food online and reserve tables.
          Built using <strong>Angular</strong> for frontend and
          <strong> Java</strong> for backend.
        </p>
      </div>
    </div>

    {/* Project 2 */}
    <div className="project-card" data-aos="fade-up">
      <img
        src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
        alt="Deco Decor Website"
      />
      <div className="project-content">
        <h3>Deco-Decor Shopping Website</h3>
        <p>
          Responsive e-commerce platform developed using
          HTML, CSS, JavaScript, Node.js, and MySQL.
        </p>
      </div>
    </div>

    {/* Project 3 */}
    <div className="project-card" data-aos="fade-up">
      <img
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        alt="Car Pooling System"
      />
      <div className="project-content">
        <h3>Car Pooling System</h3>
        <p>
          Web-based car pooling application developed using
          ASP.NET, C#, Bootstrap, and SQL Server.
        </p>
      </div>
    </div>

  </div>
{/* ================= Project Gallery ================= */}
 <div className="project-gallery-section" data-aos="fade-up">
  <h3 className="gallery-title">Project Gallery</h3>

  <div className="gallery">
    <img src={screenshot1} alt="Gallery 1" />
    <img src={screenshot2} alt="Gallery 2" />
    <img src={screenshot3} alt="Gallery 3" />
    <img src={screenshot4} alt="Gallery 4" />
    <img src={screenshot5} alt="Gallery 5" />
  </div>
</div>
</section>
{/* ================= SERVICES ================= */}
<section id="services" className="section services">
  <div className="services-overlay">

    

    <h2 className="section-title" data-aos="fade-up">
      Services I Offer
    </h2>

    <div className="services-container">

      <div className="service-card" data-aos="fade-up">
        <div className="service-icon">{'</>'}</div>
        <h3>Web Development</h3>
        <p>
          Designing and developing modern, responsive,
          and user-friendly websites and applications.
        </p>
      </div>

      <div className="service-card" data-aos="fade-up">
        <div className="service-icon">🧪</div>
        <h3>Software Testing</h3>
        <p>
          Manual and automation testing to ensure
          quality, reliability, and performance.
        </p>
      </div>

      <div className="service-card" data-aos="fade-up">
        <div className="service-icon">⚙️</div>
        <h3>Automation Solutions</h3>
        <p>
          Creating automation scripts to improve
          efficiency and workflow optimization.
        </p>
      </div>

      <div className="service-card" data-aos="fade-up">
        <div className="service-icon">🛠️</div>
        <h3>Technical Support</h3>
        <p>
          Providing troubleshooting, system support,
          and IT assistance for applications and systems.
        </p>
      </div>

    </div>
  </div>
</section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section">
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Contact Me
        </h2>

        <form onSubmit={sendEmail} className="contact-form">
          <input name="user_name" placeholder="Your Name" required />
          <input name="user_email" type="email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default App;