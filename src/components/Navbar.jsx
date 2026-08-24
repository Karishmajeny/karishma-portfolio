import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* LOGO */}
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
          aria-label="Karishma Home"
        >
          K<span>.</span>
        </a>


        {/* NAVIGATION */}
        <nav
          className={`nav-links ${menuOpen ? "active" : ""}`}
        >

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>

          <a href="#certifications" onClick={closeMenu}>
            Certifications
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

        </nav>


        {/* SOCIAL LINKS */}
        <div className="nav-socials">

          <a
            href="https://github.com/Karishmajeny"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={19} strokeWidth={1.8} />
          </a>

          <a
            href="https://www.linkedin.com/in/karishma-sherin-jenifer-313a70320/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} strokeWidth={1.8} />
          </a>

        </div>


        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>

    </header>
  );
}

export default Navbar;