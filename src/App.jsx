import "./App.css";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">K.</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>

        {/* HERO */}
        <Hero />

        {/* ABOUT */}
        <section id="about" className="section">

          <p className="section-label">
            01 — ABOUT
          </p>

          <h2 className="section-title">
            A little about me
          </h2>

          <div className="about-grid">

            <div>
              <p>
                I'm Karishma, a B.Tech student specializing
                in Artificial Intelligence and Data Science.
              </p>

              <p>
                I enjoy working at the intersection of AI,
                data and software development. My goal is to
                create technology that is not only intelligent,
                but also useful and accessible to people.
              </p>

              <p>
                From building AI-powered applications to
                participating in hackathons, I'm constantly
                learning and experimenting with new
                technologies.
              </p>
            </div>

            <div className="about-stats">

              <div>
                <strong>AI</strong>
                <span>Artificial Intelligence</span>
              </div>

              <div>
                <strong>DS</strong>
                <span>Data Science</span>
              </div>

              <div>
                <strong>WEB</strong>
                <span>Development</span>
              </div>

              <div>
                <strong>∞</strong>
                <span>Learning</span>
              </div>

            </div>

          </div>

        </section>

        {/* SKILLS */}
        <section id="skills" className="section">

          <p className="section-label">
            02 — SKILLS
          </p>

          <h2 className="section-title">
            Technologies I work with
          </h2>

          <div className="skills-grid">

            <div className="skill-card">
              <h3>Languages</h3>

              <div className="tags">
                <span>Python</span>
                <span>Java</span>
                <span>C++</span>
                <span>C</span>
                <span>SQL</span>
              </div>
            </div>

            <div className="skill-card">
              <h3>AI & Data</h3>

              <div className="tags">
                <span>Machine Learning</span>
                <span>Data Science</span>
                <span>AI</span>
                <span>RAG</span>
                <span>LLMs</span>
              </div>
            </div>

            <div className="skill-card">
              <h3>Development</h3>

              <div className="tags">
                <span>React</span>
                <span>Flask</span>
                <span>Streamlit</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>
            </div>

            <div className="skill-card">
              <h3>Tools</h3>

              <div className="tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
                <span>MySQL</span>
                <span>Firebase</span>
              </div>
            </div>

          </div>

        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">

          <p className="section-label">
            03 — PROJECTS
          </p>

          <h2 className="section-title">
            Things I've built
          </h2>

          <div className="projects-grid">

            {/* SAHAAI */}
            <article className="project-card featured">

              <div className="featured-label">
                FEATURED • HACKATHON PROJECT
              </div>

              <div className="project-number">
                01
              </div>

              <h3>
                SahaAI
              </h3>

              <p className="project-subtitle">
                AI Accessibility Copilot
              </p>

              <p>
                An AI-powered accessibility copilot designed
                to make digital services easier to understand
                and use. SahaAI combines multimodal AI,
                document assistance, voice interaction and
                personalized guidance to help users navigate
                complex digital services.
              </p>

              <div className="project-tags">
                <span>AI</span>
                <span>LLM</span>
                <span>OCR</span>
                <span>React</span>
                <span>Multimodal AI</span>
              </div>

              <div className="project-links">

                <a
                  href="https://github.com/ashcodez11/SahaAI-mobile"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

        

              </div>

            </article>

            {/* SMART ENERGY */}
            <article className="project-card">

              <div className="project-number">
                02
              </div>

              <h3>
                Smart Energy Optimization
              </h3>

              <p>
                A machine-learning based system that predicts
                energy consumption and provides optimization
                insights using historical consumption and
                weather data.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>MySQL</span>
                <span>Streamlit</span>
              </div>

              <div className="project-links">

                <a
                  href="https://github.com/Karishmajeny/Smart-Energy-Optimization"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </article>

            {/* SONG RECOMMENDATION */}
            <article className="project-card">

              <div className="project-number">
                03
              </div>

              <h3>
                AI Song Recommendation System
              </h3>

              <p>
                A machine-learning recommendation system
                that analyzes music features and recommends
                songs based on similarity between tracks.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Spotify Dataset</span>
              </div>

              <div className="project-links">

                <a
                  href="https://github.com/Karishmajeny/AI-Song-Recommendation-System"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </article>

            {/* ELECTRICITY */}
            <article className="project-card">

              <div className="project-number">
                04
              </div>

              <h3>
                Electricity Bill Predictor
              </h3>

              <p>
                A machine-learning application that predicts
                electricity consumption and estimated bills
                using historical usage patterns.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>Random Forest</span>
                <span>Streamlit</span>
              </div>

              <div className="project-links">

                <a
                  href="https://github.com/Karishmajeny/electricity-bill-ai"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </article>

          </div>

        </section>

        {/* EXPERIENCE */}
        {/* EXPERIENCE */}
<section id="experience" className="section">

  <p className="section-label">
    04 — EXPERIENCE
  </p>

  <h2 className="section-title">
    What I've been working on
  </h2>

  <div className="timeline">
    {/* STUDY COMRADE */}
<div className="timeline-item">

  <div className="timeline-dot current"></div>

  <div className="timeline-content">

    <div className="timeline-header">
      <div>
        <h3>
          AI & Data Science Intern
        </h3>

        <p className="company">
          Study Comrade
        </p>
      </div>

      <span className="timeline-date current-date">
        CURRENT
      </span>
    </div>

    <p>
      Currently gaining practical experience in Artificial
      Intelligence and Data Science through hands-on
      technical work and real-world problem solving.
    </p>

    <div className="experience-tags">
      <span>Artificial Intelligence</span>
      <span> Data Science</span>
      <span> Python</span>
    </div>

  </div>

</div>

    {/* PINNACLE LABS */}
    <div className="timeline-item">

      <div className="timeline-dot"></div>

      <div className="timeline-content">

        <div className="timeline-header">
          <div>
            <h3>
              Web Development Intern
            </h3>

            <p className="company">
              Pinnacle Labs
            </p>
          </div>

          <span className="timeline-date">
            Jul — Aug 2026
          </span>
        </div>

        <p>
          Worked on web development projects, building
          responsive and functional applications while
          gaining practical experience with modern
          development tools and workflows.
        </p>

        <div className="experience-tags">
          <span>Web Development</span>
          <span> React</span>
          <span> HTML</span>
          <span> CSS</span>
        </div>

      </div>

    </div>


    {/* GENZ EDUCATE WING */}
    <div className="timeline-item">

      <div className="timeline-dot"></div>

      <div className="timeline-content">

        <div className="timeline-header">
          <div>
            <h3>
              Data Science Intern
            </h3>

            <p className="company">
              GenZ Educate Wing
            </p>
          </div>

          <span className="timeline-date">
            Feb — Apr 2026
          </span>
        </div>

        <p>
          Gained practical exposure to data science and
          machine learning workflows, working with Python,
          data analysis and problem-solving techniques.
        </p>

        <div className="experience-tags">
          <span>Python</span>
          <span> Data Science</span>
          <span> Machine Learning</span>
        </div>

      </div>

    </div>


    {/* HACKATHONS */}
    <div className="timeline-item">

      <div className="timeline-dot"></div>

      <div className="timeline-content">

        <div className="timeline-header">
          <div>
            <h3>
              Hackathons & Technical Projects
            </h3>

            <p className="company">
              Building • Experimenting • Learning
            </p>
          </div>

          <span className="timeline-date">
            2025 — Present
          </span>
        </div>

        <p>
          Building practical AI and software solutions
          through personal projects and hackathons.
          Recent work includes SahaAI, an AI-powered
          accessibility copilot focused on making digital
          services easier to understand and use.
        </p>

        <div className="experience-tags">
          <span>AI</span>
          <span> Machine Learning</span>
          <span> React</span>
          <span> Hackathons</span>
        </div>

      </div>

    </div>


    {/* EDUCATION */}
    <div className="timeline-item">

      <div className="timeline-dot"></div>

      <div className="timeline-content">

        <div className="timeline-header">
          <div>
            <h3>
              B.Tech — Artificial Intelligence & Data Science
            </h3>

            <p className="company">
              REVA University
            </p>
          </div>

          <span className="timeline-date">
            2024 — Present
          </span>
        </div>

        <p>
          Developing a foundation in data structures,
          programming, artificial intelligence, machine
          learning, data science and software development.
        </p>

        <div className="experience-tags">
          <span>AI & DS</span>
          <span> Data Structures</span>
          <span> Programming</span>
        </div>

      </div>

    </div>

  </div>

</section>
{/* CERTIFICATIONS */}
<section id="certifications" className="section">

  <p className="section-label">
    05 — CERTIFICATIONS & LEARNING
  </p>

  <h2 className="section-title">
    Always learning. Always building.
  </h2>

  <div className="certifications-grid">

    <div className="certificate-card">
      <div className="certificate-icon">
        DS
      </div>

      <div>
        <h3>
          Fundamentals of Data Science
        </h3>

        <p>
          IBM
        </p>

        <span>
          Certification
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        AI
      </div>

      <div>
        <h3>
          AI Tools & ChatGPT Workshop
        </h3>

        <p>
          be10X
        </p>

        <span>
          Workshop
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        EX
      </div>

      <div>
        <h3>
          Excel Automation
        </h3>

        <p>
          Certification
        </p>

        <span>
          Technical Skill
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        INT
      </div>

      <div>
        <h3>
          Internship Experience
        </h3>

        <p>
          Professional Experience
        </p>

        <span>
          Internship
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        CL
      </div>

      <div>
        <h3>
          Claude Workshop
        </h3>

        <p>
          Certometer
        </p>

        <span>
          Workshop
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        GPT
      </div>

      <div>
        <h3>
          Build Your Own ChatGPT Bootcamp
        </h3>

        <p>
          Participation Certificate
        </p>

        <span>
          Bootcamp
        </span>
      </div>
    </div>


    <div className="certificate-card">
      <div className="certificate-icon">
        SQL
      </div>

      <div>
        <h3>
          SQL Course
        </h3>

        <p>
          UniAthena
        </p>

        <span>
          Course
        </span>
      </div>
    </div>

  </div>

</section>

        {/* CONTACT */}
        <section id="contact" className="contact">

          <p className="section-label">
            05 — CONTACT
          </p>

          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>

          <p>
            I'm always interested in hackathons,
            internships, projects and opportunities
            to learn and collaborate.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="primary"
          >
            Get In Touch →
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <p>
          © 2026 Karishma Sherin Jenifer
        </p>

        <p>
          Built with React & curiosity.
        </p>

      </footer>

    </div>
  );
}

export default App;