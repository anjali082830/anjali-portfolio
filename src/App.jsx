import { motion } from "framer-motion";
import "./App.css";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import profilePhoto from "./images/anjali.jpg";
const skillGroups = [
  {
    number: "01",
    icon: "⌘",
    title: "Programming Languages",
    skills: ["C", "C++", "Java"],
    footer: "BUILDING LOGIC",
  },
  {
    number: "02",
    icon: "◈",
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    footer: "CREATING EXPERIENCES",
  },
  {
    number: "03",
    icon: "▣",
    title: "Core Computer Science",
    skills: ["Data Structures", "OOP", "DBMS"],
    footer: "STRONG FOUNDATIONS",
  },
  {
    number: "04",
    icon: "✳",
    title: "Currently Exploring",
    skills: ["Spring Boot", "AI Integration", "Full Stack"],
    footer: "ALWAYS LEARNING",
  },
];

const projects = [
  {
    number: "01",
    name: "FitTrack AI",
    category: "WEB DEVELOPMENT",
    description:
      "A fitness-focused web application that I am building while exploring modern frontend development and AI integration.",
    tech: ["React", "JavaScript", "CSS"],
    status: "IN PROGRESS",
    symbol: "✳",
  },
  {
    number: "02",
    name: "User Management System",
    category: "APPLICATION DEVELOPMENT",
    description:
      "A user management application featuring login, registration, profile management and database operations.",
    tech: ["Python", "Tkinter", "MySQL"],
    status: "ACADEMIC PROJECT",
    symbol: "▣",
  },
  {
    number: "03",
    name: "Weather Monitoring Station",
    category: "INTERNET OF THINGS",
    description:
      "An IoT-based weather monitoring project designed around an ESP32, temperature sensor and OLED display.",
    tech: ["ESP32", "Sensors", "OLED"],
    status: "ACADEMIC PROJECT",
    symbol: "⌁",
  },
];

function App() {
  const [formStatus, setFormStatus] = useState("");
const [sending, setSending] = useState(false);

const sendEmail = async (event) => {
  event.preventDefault();
  setSending(true);
  setFormStatus("");

  const form = event.currentTarget;

  try {
    await emailjs.send(
      "service_249o2h3",
      "template_qn2q13u",
      {
        user_name: form.user_name.value,
        user_email: form.user_email.value,
        message: form.message.value,
      },
      "NBQBhQdFl39pmqzrd"
    );

    setFormStatus("Message sent successfully!");
    form.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    setFormStatus("Message could not be sent. Please try again.");
  } finally {
    setSending(false);
  }
};
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo">
          AK<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="availability">
            <span></span> AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="intro">HELLO, I'M ANJALI KUMARI</p>

          <h1>
            Building digital
            <br />
            experiences with
            <br />
            <span>technology.</span>
          </h1>

          <p className="hero-description">
            Second-year Computer Science student passionate about
            development, problem-solving and exploring the possibilities
            of AI-powered applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
            <a href="#about" className="secondary-button">
              More About Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
         
<div className="profile-card">
  <div className="profile-glow"></div>

  <img
    src={profilePhoto}
    alt="Anjali Kumari"
    className="profile-photo"
  />

  <p>ANJALI KUMARI</p>
  <div className="profile-line"></div>
  <span>LEARN · BUILD · GROW</span>
</div>

          <div className="floating-icon icon-one">{"</>"}</div>
          <div className="floating-icon icon-two">✳</div>
          <div className="floating-icon icon-three">{"{ }"}</div>
        </motion.div>

        <div className="scroll-indicator">SCROLL TO EXPLORE ↓</div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            A little about <span>myself.</span>
          </h2>
          <p>
            Curious mind. Technical foundation. Continuous growth.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
           <img
  src={profilePhoto}
  alt="Anjali Kumari"
  className="about-photo"
/>
            <h3>Anjali Kumari</h3>
            <p>Computer Science Student</p>
            <div className="about-location">⌖ Chennai, India</div>
          </div>

          <div className="about-details">
            <h3>
              Turning curiosity into <span>capability.</span>
            </h3>
            <p>
              I'm a second-year B.Tech Computer Science student
              specializing in Information Technology at SRM Institute
              of Science and Technology.
            </p>
            <p>
              I have a foundation in C, C++ and Java, and I'm currently
              exploring web development, full-stack technologies and
              AI integration. I enjoy learning how applications are
              designed, developed and brought to life.
            </p>

            <div className="about-highlights">
              <div>
                <strong>02+</strong>
                <span>Years of learning</span>
              </div>
              <div>
                <strong>03+</strong>
                <span>Programming languages</span>
              </div>
              <div>
                <strong>∞</strong>
                <span>Curiosity to learn</span>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">02 / MY EXPERTISE</p>
          <h2>
            Skills & <span>Technologies.</span>
          </h2>
          <p>
            Technologies and tools I use to learn, build, and create.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>01</span>
              <h3>Programming Languages</h3>
            </div>
            <div className="tech-grid">
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" alt="C" />
                <p>C</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" />
                <p>C++</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" />
                <p>Java</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
                <p>Python</p>
              </div>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>02</span>
              <h3>Frontend Development</h3>
            </div>
            <div className="tech-grid">
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" />
                <p>HTML5</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" />
                <p>CSS3</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
                <p>JavaScript</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
                <p>React</p>
              </div>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>03</span>
              <h3>Core Computer Science</h3>
            </div>
            <div className="tech-grid">
              <div className="tech-item">
                <div className="tech-symbol">DS</div>
                <p>DSA</p>
              </div>
              <div className="tech-item">
                <div className="tech-symbol">OOP</div>
                <p>OOP</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />
                <p>MySQL</p>
              </div>
              <div className="tech-item">
                <div className="tech-symbol">DB</div>
                <p>DBMS</p>
              </div>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-card-heading">
              <span>04</span>
              <h3>Currently Exploring</h3>
            </div>
            <div className="tech-grid">
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" alt="Spring Boot" />
                <p>Spring Boot</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" />
                <p>Git</p>
              </div>
              <div className="tech-item">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />
                <p>GitHub</p>
              </div>
              <div className="tech-item">
                <div className="tech-symbol">AI</div>
                <p>AI Integration</p>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* EDUCATION */}
      <section className="education-section" id="education">
        <div className="section-heading">
          <p className="section-label">03 / EDUCATION</p>
          <h2>
            My academic <span>journey.</span>
          </h2>
          <p>The foundation behind my technical journey.</p>
        </div>

        <div className="education-card">
          <div className="education-icon">⌂</div>

          <div className="education-content">
            <span className="education-period">2025 — 2029</span>
            <h3>Bachelor of Technology</h3>
            <h4>Computer Science and Engineering (Information Technology)</h4>
            <p>
              SRM Institute of Science and Technology
              <br />
              Kattankulathur, Chennai, India
            </p>
            <span className="education-status">UNDERGRADUATE · CURRENTLY PURSUING</span>
          </div>
        </div>
      </section>

<a href="#education">Education</a>
      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">04 / SELECTED WORK</p>
          <h2>
            Things I'm <span>building.</span>
          </h2>
          <p>
            A collection of projects where I put my learning into practice.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="project-preview">
                <div className="preview-topbar">
                  <div className="preview-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>PROJECT / {project.number}</span>
                </div>

                <div className="preview-content">
                  <div className="preview-symbol">
                    {project.symbol}
                  </div>
                  <p>{project.category}</p>
                  <h3>{project.name}</h3>
                  <span className="preview-line"></span>
                </div>
              </div>

              <div className="project-details">
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <h3>{project.name}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span>{project.category}</span>
                  <span className="project-arrow">↗</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

    
     
      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <p className="section-label">05 / GET IN TOUCH</p>
          <h2>
            Let's build something <span>together.</span>
          </h2>
          <p>
            Have an opportunity, a project idea, or just want to connect?
            I'd love to hear from you.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <p className="contact-small-label">LET'S TALK</p>
            <h3>
              Have a project in mind?
              <span> Let's make it happen.</span>
            </h3>
            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas,
              and opportunities to learn and grow.
            </p>

            <div className="contact-detail">
              <span className="contact-detail-icon">✉</span>
              <div>
                <h4>Email</h4>
                <p>Send me a message using the form.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">⌘</span>
              <div>
                <h4>Collaboration</h4>
                <p>Open to projects, internships and learning opportunities.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">✦</span>
              <div>
                <h4>Location</h4>
                <p>Chennai, India</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={sendEmail}>
            <div className="form-heading">
              <h3>Send a message</h3>
              <p>I'll get back to you as soon as possible.</p>
            </div>

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="user_name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Your Email</label>
            <input
              id="contact-email"
              type="email"
              name="user_email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your idea..."
              rows={5}
              required
            />

            <button type="submit" disabled={sending}>
              {sending ? "Sending..." : "Send Message ↗"}
            </button>

            {formStatus && (
              <p className="form-status" role="status">
                {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>



      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          AK<span>.</span>
        </a>

        <p>Designed & built by Anjali Kumari</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
