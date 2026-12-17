import { useState } from 'react';

const contactEmail = 'sagarchandpa3559@gmail.com';

function copyWithLegacyCommand(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  const previousFocus = document.activeElement;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
  }
}

type Project = {
  name: string;
  status: string;
  sourceUrl?: string;
  highlights: string[];
};

type ExperienceItem = {
  role: string;
  period: string;
  summary: string;
};

type SkillGroup = {
  label: string;
  items: string[];
};

type IntroProps = {
  wordmark: string;
  title: string;
  summary: string;
};

const projects: Project[] = [
  {
    name: 'Resume Builder',
    status: 'In progress',
    sourceUrl: 'https://github.com/sagarchandpa/resume-builder',
    highlights: [
      'Built a browser-based resume builder with live preview and multiple templates using HTML, CSS, and JavaScript.',
      'Added editing and customization features such as theme/paper views, section controls, design settings, and rich text formatting.',
      'Implemented browser export workflows for PDF, DOCX, SVG, and PNG (per project source/changelog).',
    ],
  },
];

const experience: ExperienceItem[] = [
  {
    role: 'Senior Web Designer',
    period: 'Aug 2022 – Present',
    summary: '4+ years implementing production HTML, CSS, and JavaScript.',
  },
];

const skillGroups: SkillGroup[] = [
  {
    label: 'Production web implementation',
    items: ['HTML', 'CSS', 'JavaScript', 'Responsive UI implementation'],
  },
  {
    label: 'Currently building with',
    items: ['React', 'TypeScript', 'Vite (learning through this portfolio project)'],
  },
];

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
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <div id="about" className="intro">
        <p className="eyebrow">Frontend Developer</p>
        <h1>{title}</h1>
        <p className="summary">{summary}</p>
      </div>
    </header>
  );
}

function App() {
  const [copyStatus, setCopyStatus] = useState('');

  async function handleCopyEmail() {
    setCopyStatus('Copying email address…');

    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contactEmail);
        setCopyStatus('Email address copied to clipboard.');
        return;
      }
    } catch {
      // Clipboard permissions or browser support may prevent the modern API from working.
    }

    try {
      if (copyWithLegacyCommand(contactEmail)) {
        setCopyStatus('Email address copied to clipboard.');
      } else {
        setCopyStatus('Could not copy automatically. Select and copy the email address, or use its email link.');
      }
    } catch {
      setCopyStatus('Could not copy automatically. Select and copy the email address, or use its email link.');
    }
  }

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Intro
        wordmark="Sagar"
        title="Sagar Chandpa"
        summary="I build practical web interfaces with clear structure, reliable behavior, and maintainable code."
      />

      <main id="main-content" tabIndex={-1}>
        <section id="work" className="section" aria-labelledby="work-heading">
          <p className="section-label">Selected work</p>
          <h2 id="work-heading">Work</h2>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <p className="project-status">{project.status}</p>
                </div>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {project.sourceUrl ? (
                  <p className="project-links">
                    <a href={project.sourceUrl} target="_blank" rel="noreferrer noopener">
                      Source (GitHub)
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-heading">
          <p className="section-label">Background</p>
          <h2 id="experience-heading">Experience</h2>
          <div className="stack">
            {experience.map((item) => (
              <article className="entry" key={item.role}>
                <div className="entry-header">
                  <h3>{item.role}</h3>
                  <p className="entry-meta">{item.period}</p>
                </div>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-heading">
          <p className="section-label">Capabilities</p>
          <h2 id="skills-heading">Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="education">
            <h3>Education</h3>
            <p>
              <strong>B.Tech in Computer Engineering</strong> (2023)
            </p>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-heading">
          <p className="section-label">Get in touch</p>
          <h2 id="contact-heading">Contact</h2>
          <ul className="contact-list">
            <li className="contact-email">
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              <button className="copy-email-button" type="button" onClick={handleCopyEmail}>
                Copy email
              </button>
            </li>
            <li>
              <a href="https://github.com/sagarchandpa" target="_blank" rel="noreferrer noopener">
                GitHub profile
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/sagarchandpa" target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://x.com/sagarkchandpa" target="_blank" rel="noreferrer noopener">
                X
              </a>
            </li>
            <li>
              <a href="https://instagram.com/sagarchandpa" target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
            </li>
          </ul>
          <p className="copy-status" role="status" aria-live="polite">
            {copyStatus}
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
