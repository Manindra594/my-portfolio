
import Navbar from "./Navbar";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
  
{/* HERO SECTION */}
<section id="home" className="home-section">

  <div className="hero-content">
    <p className="hero-tag">HELLO, I'M</p>
    <h1>Manindra<span>.</span></h1>
    <h2>Java Backend Developer</h2>

    <p className="hero-description">
      I build scalable backend applications using Java,
      Spring Boot and PostgreSQL. I enjoy solving problems
      and creating useful software applications.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="btn-primary">
        View My Projects
      </a>

      <a href="#contact" className="btn-secondary">
        Contact Me
      </a>

      <a
        href="/resume.pdf"
        download="Manindra_Resume.pdf"
        className="btn-primary"
      >
        Download Resume
      </a>
    </div>
  </div>

  {/* PROFILE IMAGE */}
  <div className="hero-image">
    <img src="/profile.png" alt="Manindra profile" />
  </div>

</section>


        {/* ABOUT SECTION */}
        <section id="about" className="about-section">
          <div className="section-container">
            <p className="section-tag">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>

            <p className="about-description">
              I am a 2025 Electronics and Communication Engineering
              graduate with a strong interest in software development.
              I have developed practical experience with Java,
              Spring Boot, React and PostgreSQL by building full-stack
              applications.

              I enjoy learning new technologies, solving problems and
              developing applications that solve real-world challenges.
            </p>

            <div className="about-details">
              <div>
                <h3>Education</h3>
                <p>B.Tech – Electronics and Communication Engineering</p>
                <p>Vidya Jyothi Institute of Technology</p>
                <p>2021 – 2025</p>
              </div>

              <div>
                <h3>Career Focus</h3>
                <p>Java Backend Development</p>
                <p>Spring Boot Applications</p>
                <p>Full Stack Development</p>
              </div>
            </div>
          </div>
        </section>


{/* SKILLS SECTION */}
<section id="skills" className="skills-section">
  <div className="section-container">
    <p className="section-tag">WHAT I WORK WITH</p>

    <h2>Technical <span>Skills</span></h2>

    <div className="skills-grid">
      <div className="skill-card">
        <h3>Programming</h3>
        <p>Java</p>
        <p>JavaScript</p>
        <p>Python</p>
      </div>

      <div className="skill-card">
        <h3>Backend Development</h3>
        <p>Spring Boot</p>
        <p>Spring Security</p>
        <p>REST APIs</p>
        <p>Hibernate / JPA</p>
      </div>

      <div className="skill-card">
        <h3>Frontend Development</h3>
        <p>HTML</p>
        <p>CSS</p>
        <p>React.js</p>
      </div>

      <div className="skill-card">
        <h3>Database</h3>
        <p>PostgreSQL</p>
        <p>MySQL</p>
        <p>SQL</p>
      </div>

      <div className="skill-card">
        <h3>Tools</h3>
        <p>Git & GitHub</p>
        <p>VS Code</p>
        <p>IntelliJ IDEA</p>
        <p>Postman</p>
      </div>
    </div>
  </div>
</section>

{/* TRAINING & ACHIEVEMENTS SECTION */}
<section id="training" className="training-section">
  <div className="section-container">
    <p className="section-tag">LEARNING & ACTIVITIES</p>
    <h2>Training & <span>Achievements</span></h2>

    <div className="training-grid">
      <div className="training-card">
        <h3>Java Full Stack Development</h3>
        <p className="training-provider">AccioJob</p>
        <p>
          Completed a Java Full Stack Development course covering
          Java, Spring Boot, React, SQL and Data Structures & Algorithms.
        </p>
      </div>

      <div className="training-card">
        <h3>NCC A Certificate</h3>
        <p className="training-provider">National Cadet Corps (NCC)</p>
        <p>
          Earned the NCC A Certificate during school (Classes 9–10),
          demonstrating discipline, teamwork and leadership.
        </p>
      </div>
    </div>
  </div>
</section>

{/* PROJECTS SECTION */}
<section id="projects" className="projects-section">
  <div className="section-container">
    <p className="section-tag">MY RECENT WORK</p>

    <h2>Featured <span>Projects</span></h2>

    <div className="projects-grid">

      {/* PROJECT 1 - CWMS */}
      <div className="project-card">
        <div className="project-content">
          <p className="project-number">01 / FULL STACK</p>

          <h3>Collaborative Workspace Management System</h3>

          <p className="project-description">
            A workspace management application designed to
            organize organizations, workspaces, projects and
            tasks with role-based access control.
          </p>

          <div className="project-tech">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>PostgreSQL</span>
            <span>Spring Security</span>
                      <span>JWT</span>
          </div>

          <a
            href="https://github.com/Manindra594/collaborative-workspace-management-system"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View on GitHub →
          </a>
        </div>
      </div>

      {/* PROJECT 2 - BOOKMYSHOW */}
      <div className="project-card">
        <div className="project-content">
          <p className="project-number">02 / FULL STACK</p>

          <h3>BookMyShow Clone</h3>

          <p className="project-description">
            A movie ticket booking application where users can
            explore shows, check seat availability and book
            multiple tickets with booking confirmation.
          </p>

          <div className="project-tech">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>PostgreSQL</span>
          </div>
          

          <a
            href="https://github.com/Manindra594/BookMyShow-Movie-Ticket-Booking-System"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View on GitHub →
          </a>
        </div>
      </div>

      {/* PROJECT 3 - TIC TAC TOE */}
      <div className="project-card">
        <div className="project-content">
          <p className="project-number">03 / JAVA APPLICATION</p>

          <h3>Tic Tac Toe Game Management System</h3>

          <p className="project-description">
            A Java-based two-player game application featuring
            user registration, login, turn-based gameplay,
            winner detection, draw detection and game history.
          </p>

          <div className="project-tech">
            <span>Java</span>
            <span>OOP</span>
            <span>Collections</span>
            <span>Data Structures</span>
          </div>

          <a
            href="https://github.com/Manindra594/TicTacToe-Game-ManagementSystem"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            View GitHub Profile →
          </a>
        </div>
      </div>

    </div>
  </div>
</section>


{/* CONTACT SECTION */}
<section id="contact" className="contact-section">
  <div className="section-container">
    <p className="section-tag">GET IN TOUCH</p>

    <h2>Let's Work <span>Together</span></h2>

    <p className="contact-description">
      I'm interested in Java Developer and Backend Developer
      opportunities. Feel free to contact me if you have an
      opportunity or would like to discuss a project.
    </p>

    <div className="contact-details">
      <a href="mailto:dudyalamanindra@gmail.com">
        Email Me
      </a>

      <a href="https://www.linkedin.com/in/manindraa" target="_blank" rel="noreferrer">
        LinkedIn
      </a>

      <a href="https://github.com/Manindra594" target="_blank" rel="noreferrer">
        GitHub
      </a>
    </div>
  </div>
</section>

      </main>

<footer className="footer">
  <p>© 2026 Manindra. All rights reserved.</p>
  <p>Designed & Built with React</p>
</footer>

    </>
  );
}

export default App;



