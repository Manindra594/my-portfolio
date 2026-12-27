
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          Manindra<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#training">Training</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-socials">
          <a href="https://github.com/Manindra594" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/manindraa" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


