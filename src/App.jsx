import "./App.css";

function App() {
  return (
    <div className="container">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="logo">Humesh</div>

        <div className="navLinks">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="hero" id="home">

        <div className="heroGrid">

          {/* LEFT SIDE */}
          <div className="heroSide">
            <h4>BACKEND FOCUS</h4>
            <p>
              Designing RESTful APIs, authentication systems,
              and scalable backend architectures using
              Spring Boot and SQL.
            </p>
          </div>

          {/* CENTER */}
          <div className="heroCenter">
            <h1>Humesh Rajput</h1>
            <h2>Java Full Stack Developer</h2>

            <p>
              Building clean, maintainable, and scalable web
              applications with modern full-stack technologies.
            </p>

            <div className="buttons">

              {/* ✅ Resume Download (WORKING) */}
              <a
                href="/humesh-resume.pdf"
                download="Humesh_Rajput_Resume.pdf"
                className="resumeBtn"
              >
                ⬇ Download Resume
              </a>

              <a href="#projects" className="projectBtn">
                View Projects →
              </a>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="heroSide">
            <h4>FRONTEND CRAFT</h4>
            <p>
              Crafting responsive, accessible UIs with React,
              HTML, CSS, Bootstrap and performance-focused UX.
            </p>
          </div>

        </div>

      </section>

      {/* ================= SKILLS ================= */}
      <section className="skills" id="skills">
        <h2>Tech Stack</h2>

        <div className="skillBox">
          <span>HTML</span>
          <span>CSS</span>
          <span>Bootstrap</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Java</span>
          <span>Spring Boot</span>
          <span>MySQL</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="projects" id="projects">
        <h2>Projects</h2>

        <div className="projectGrid">

          <div className="projectCard">
            <h3>Food Ordering Platform</h3>
            <p>
              Full Stack app with authentication, cart,
              and order management using React + Spring Boot.
            </p>
          </div>

          <div className="projectCard">
            <h3>Weather Application</h3>
            <p>
              Real-time weather dashboard using public REST API
              and React Hooks.
            </p>
          </div>

          <div className="projectCard">
            <h3>Billing Management Software</h3>
            <p>
              GST billing system with CRUD operations and
              invoice generation.
            </p>
          </div>

        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="contact" id="contact">
        <h2>Get In Touch</h2>

        <div className="contactBox">

          <div className="contactCard">
            <h3>📧 Email</h3>
            <p>humeshrajput70@gmail.com</p>
          </div>

          <div className="contactCard">
            <h3>📱 Phone</h3>
            <p>+91 7053633741</p>
          </div>

          <div className="contactCard">
            <h3>📍 Location</h3>
            <p>Pune, Maharashtra</p>
          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 Humesh Rajput | Java Full Stack Developer
      </footer>

    </div>
  );
}

export default App;