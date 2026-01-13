import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import emailjs from "@emailjs/browser";
import profileImg from "./assets/profile.jpeg";

import screenshot1 from "./assets/screenshot1.png";
import screenshot2 from "./assets/screenshot2.png";
import screenshot3 from "./assets/screenshot3.png";
import screenshot4 from "./assets/screenshot4.png";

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
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  /* ================= IMAGE MODAL ================= */
  const [selectedImage, setSelectedImage] = useState(null);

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

    emailjs
      .sendForm(
        "service_tmbuhl9",
        "template_q5x9vpd",
        e.target,
        "8P94t1e8aGCeRfaqj"
      )
      .then(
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
  useEffect(() => {
  let timeout;

  const handleScroll = () => {
    const whatsapp = document.querySelector(".whatsapp-float");
    if (!whatsapp) return;

    whatsapp.classList.add("hide-whatsapp");

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      whatsapp.classList.remove("hide-whatsapp");
    }, 300);
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <section id="home" className="section hero">
  <div className="hero-content" data-aos="fade-up">
    <h1>Hi, I’m Amritha</h1>
    <p>MCA Graduate | Tech Support | Aspiring Software Developer</p>

    {/* Know More Button */}
    <a href="#about" className="hero-btn">
      Know More About Me
    </a>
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

            <div className="resume-actions">
  {/* VIEW RESUME */}
  <a
    href="/Amritha_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="resume-btn view"
  >
    View Resume
  </a>

  {/* DOWNLOAD RESUME */}
  <a
    href="/Amritha_Resume.pdf"
    download
    className="resume-btn download"
  >
    Download Resume
  </a>
</div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section skills">
        <h2 className="section-title" data-aos="fade-up">
          Skills
        </h2>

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
          <div className="project-card" data-aos="fade-up">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
              alt="E-Restaurant"
            />
            <div className="project-content">
              <h3>E-Restaurant</h3>
              <p>
                Full-stack restaurant application built using Angular and Java.
              </p>
            </div>
          </div>

          <div className="project-card" data-aos="fade-up">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36"
              alt="Deco Decor"
            />
            <div className="project-content">
              <h3>Deco-Decor Shopping Website</h3>
              <p>
                E-commerce platform using HTML, CSS, JavaScript, Node.js, and
                MySQL.
              </p>
            </div>
          </div>

          <div className="project-card" data-aos="fade-up">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
              alt="Car Pooling"
            />
            <div className="project-content">
              <h3>Car Pooling System</h3>
              <p>
                Web-based system using ASP.NET, C#, Bootstrap, and SQL Server.
              </p>
            </div>
          </div>
        </div>

        {/* ================= PROJECT GALLERY ================= */}
        <div className="project-gallery-section" data-aos="fade-up">
          <h3 className="gallery-title">Project Gallery</h3>

          <div className="gallery">
            <img src={screenshot1} onClick={() => setSelectedImage(screenshot1)} />
            <img src={screenshot2} onClick={() => setSelectedImage(screenshot2)} />
            <img src={screenshot3} onClick={() => setSelectedImage(screenshot3)} />
            <img src={screenshot4} onClick={() => setSelectedImage(screenshot4)} />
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
              <p>Modern responsive websites and applications.</p>
            </div>

            <div className="service-card" data-aos="fade-up">
              <div className="service-icon">🧪</div>
              <h3>Software Testing</h3>
              <p>Manual and automation testing.</p>
            </div>

            <div className="service-card" data-aos="fade-up">
              <div className="service-icon">⚙️</div>
              <h3>Automation Solutions</h3>
              <p>Workflow automation and scripting.</p>
            </div>

            <div className="service-card" data-aos="fade-up">
              <div className="service-icon">🛠️</div>
              <h3>Technical Support</h3>
              <p>System troubleshooting and IT support.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
  <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
    Contact Me
  </h2>

  <div className="contact-wrapper">

    {/* CONTACT INFO */}
    <div className="contact-info">
      <h3>Get in Touch</h3>

      <p>
    📧 Email:{" "}
    <a href="mailto:connectamrithapadmanabhan@gmail.com" className="contact-link">
      connectamrithapadmanabhan@gmail.com
    </a>
  </p>

  <p>
    📞 Phone:{" "}
    <a href="tel:+918075308451" className="contact-link">
      +91 80753 08451
    </a>
  </p>
      <p>📍Thiruvananthapuram, Kerala, India</p>
    </div>

    {/* CONTACT FORM */}
    <form onSubmit={sendEmail} className="contact-form">
      <input
        name="user_name"
        placeholder="Your Name"
        required
      />

      <input
        name="user_email"
        type="email"
        placeholder="Your Email"
        required
      />

      <textarea
        name="message"
        rows="5"
        placeholder="Your Message"
        required
      />

      <button type="submit">Send Message</button>
    </form>

  </div>
   {/* BACK TO TOP BUTTON */}
<a href="#home" className="back-to-top" aria-label="Back to top">
  ↑
</a>
</section>

      {/* ================= IMAGE MODAL ================= */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <span className="close-btn">&times;</span>
          <img
            src={selectedImage}
            alt="Full View"
            className="modal-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
      

      
      {/* STICKY HIRE ME BUTTON */}
    <a href="#contact" className="hire-me-btn">
      Let's catch up
    </a>
    {/* WHATSAPP FLOATING BUTTON */}
<a
  href="https://wa.me/918075308451?text=Hi%20Amritha,%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect."
  className="whatsapp-float"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat on WhatsApp"
>
  <i className="fab fa-whatsapp"></i>
  <span className="whatsapp-tooltip">Chat with me</span>
</a>
 <Footer />
    </>
  );
}

export default App;