import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-title">Nabhan V Nazar</h1>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#hobbies">Hobbies</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <header className="header">
        <h1>Nabhan V Nazar</h1>
        <p>Fullstack Web Developer ✨</p>
      </header>

      <section id="about" className="about">
        <h2>About Me</h2>
        <p>I am a passionate fullstack web developer with expertise in various programming languages and technologies. I love creating innovative solutions and bringing ideas to life through code. With a strong foundation in both frontend and backend development, I enjoy tackling complex problems and building user-friendly applications. My journey in tech has been driven by curiosity and a desire to make a positive impact through technology.</p>
      </section>

      <section id="hobbies" className="hobbies">
        <h2>Hobbies</h2>
        <ul>
          <li>Reading technical books and staying updated with latest trends</li>
          <li>Coding personal projects and contributing to open source</li>
          <li>Playing football and staying active</li>
          <li>Gaming and exploring virtual worlds</li>
        </ul>
      </section>

      <section id="skills" className="skills">
        <h2>Skills</h2>
        <ul>
          <li>Fullstack development with Python, Java, JavaScript, and frameworks like React and Node.js</li>
          <li>Database management with SQL and NoSQL databases</li>
          <li>Version control with Git and collaborative development</li>
          <li>Problem-solving and algorithmic thinking</li>
        </ul>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>Personal Portfolio</h3>
            <p>A responsive React-based portfolio website showcasing my skills and projects.</p>
            <a href="#" className="project-link">View Project</a>
          </div>
          <div className="project-card">
            <h3>E-commerce Platform</h3>
            <p>A fullstack web application for online shopping with payment integration.</p>
            <a href="#" className="project-link">View Project</a>
          </div>
          <div className="project-card">
            <h3>Task Management App</h3>
            <p>A collaborative task management tool built with modern web technologies.</p>
            <a href="#" className="project-link">View Project</a>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Let's connect! Feel free to reach out for collaborations or opportunities.</p>
        <div className="contact-links">
          <a href="mailto:nabhan@example.com" className="contact-link">Email</a>
          <a href="https://linkedin.com/in/nabhanvnazar" className="contact-link">LinkedIn</a>
          <a href="https://github.com/nabhanvnazar" className="contact-link">GitHub</a>
        </div>
      </section>
    </div>
  )
}

export default App
