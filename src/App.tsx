type IntroProps = {
  wordmark: string;
  title: string;
  summary: string;
};

function Intro({ wordmark, title, summary }: IntroProps) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <a className="wordmark" href="#about">
          {wordmark}
        </a>
        <ul className="nav-links">
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <div id="about" className="intro">
        <h1>{title}</h1>
        <p className="summary">{summary}</p>
      </div>
    </header>
  );
}

function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Intro
        wordmark="Sagar"
        title="Sagar Chandpa — Frontend Developer"
        summary="I build practical web interfaces with clear structure, reliable behavior, and maintainable code."
      />

      <main id="main-content" tabIndex={-1}>
        <section id="work" className="section" aria-labelledby="work-heading">
          <p className="section-label">Selected work</p>
          <h2 id="work-heading">Work</h2>
          <article className="project-card">
            <div className="project-card-header">
              <h3>Resume Builder</h3>
              <p className="project-status">In progress</p>
            </div>
          </article>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-heading">
          <p className="section-label">Get in touch</p>
          <h2 id="contact-heading">Contact</h2>
          <p>
            <a href="https://github.com/sagarchandpa" target="_blank" rel="noreferrer noopener">
              GitHub profile
            </a>
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Sagar Chandpa</p>
      </footer>
    </div>
  );
}

export default App;
