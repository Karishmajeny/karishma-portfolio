import profileImage from "../assets/profile.jpeg";

function Hero() {
  return (
    <section id="home" className="hero">

      {/* LEFT SIDE */}

      <div className="hero-text">

        <div className="status-badge">
          <span className="status-dot"></span>
          Open to Hackathons & Opportunities
        </div>

        <p className="eyebrow">
          AI & DATA SCIENCE DEVELOPER
        </p>

        <h1>
          Hi, I'm <span>Karishma.</span>
        </h1>

        <h2>
          Building AI-powered solutions
  for real-world problems.
        </h2>

        <p className="description">
          B.Tech AI & Data Science student passionate about
          Artificial Intelligence, Machine Learning and
          full-stack development. I build practical,
          user-focused solutions that turn real-world
          problems into meaningful digital experiences.
        </p>

        <div className="buttons">

          <a
            href="#projects"
            className="primary"
          >
            View My Projects →
          </a>

          <a
            href="#contact"
            className="secondary"
          >
            Contact Me
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/Karishmajeny"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/karishma-sherin-jenifer-313a70320/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

        </div>

      </div>


      {/* RIGHT SIDE — PROFILE PHOTO */}

      <div className="hero-card">

        <div className="profile-container">

          <div className="profile-glow"></div>

          <img
            src={profileImage}
            alt="Karishma Sherin Jenifer"
            className="profile-image"
          />

          <div className="profile-ring"></div>

        </div>

      </div>

    </section>
  );
}

export default Hero;