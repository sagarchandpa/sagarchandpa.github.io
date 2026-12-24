import { useEffect, useState } from 'react';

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

type Theme = 'dark' | 'light';

type IntroProps = {
  wordmark: string;
  title: string;
  summary: string;
  theme: Theme;
  onToggleTheme: () => void;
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

function Intro({ wordmark, title, summary, theme, onToggleTheme }: IntroProps) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary">
        <a className="wordmark" href="#about">
          {wordmark}
        </a>
        <div className="nav-tools">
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
              <a href="#about-me">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
              </svg>
            )}
          </button>
        </div>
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
  const [theme, setTheme] = useState<Theme>('dark');
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function handleToggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  }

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
        theme={theme}
        onToggleTheme={handleToggleTheme}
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
                  <p className="project-status">
                    <span className="status-indicator" aria-hidden="true" />
                    {project.status}
                  </p>
                </div>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {project.sourceUrl ? (
                  <p className="project-links">
                    <a
                      className="project-source-link"
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`View ${project.name} source on GitHub (opens in a new tab)`}
                      title="View source on GitHub"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                      </svg>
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

        <section id="about-me" className="section" aria-labelledby="about-heading">
          <p className="section-label">About</p>
          <h2 id="about-heading">About Me</h2>
          <div className="stack">
            <p className="summary">
              I'm a Software Developer with a background in Computer Engineering and a passion for
              building practical, well-engineered solutions.
            </p>
            <p className="summary">
              My journey started with web development, where I developed a strong foundation in
              frontend technologies and creating user-focused digital experiences. Over time, my
              curiosity has taken me beyond the interface — exploring software architecture,
              automation, backend development, and how different systems work together.
            </p>
            <p className="summary">
              I enjoy turning ideas into functional projects, understanding problems at their core,
              and building tools that make everyday workflows simpler and more efficient. From
              developing web applications to designing automation systems, I believe good software
              is not just about writing code — it's about solving problems thoughtfully.
            </p>
            <p className="summary">
              I'm continuously learning, experimenting with new technologies, and expanding my
              engineering perspective. Currently, I'm exploring React, TypeScript, Python, and deeper
              software engineering concepts.
            </p>
            <p className="summary">
              <strong>
                My goal is simple: keep building, keep learning, and create software that makes a
                difference.
              </strong>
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
          </ul>
          <ul className="social-links" aria-label="Social profiles">
            <li>
              <a
                className="social-link"
                href="https://github.com/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://linkedin.com/in/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <svg className="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10H5.67v8h2.67v-8Zm-.03-2.46a1.55 1.55 0 1 0-3.1 0 1.55 1.55 0 0 0 3.1 0ZM18.34 13.42c0-2.42-1.29-3.55-3.01-3.55a2.6 2.6 0 0 0-2.34 1.28V10h-2.67v8h2.67v-4.17c0-1.1.21-2.17 1.58-2.17 1.35 0 1.37 1.26 1.37 2.24V18h2.4v-4.58Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://x.com/sagarkchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="X profile (opens in a new tab)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.03l-5.5-7.2-6.3 7.2H1.48l8.6-9.83L1 1.5h7.2l4.97 6.57L18.9 1.5Zm-1.29 18.96h2.04L7.49 3.43H5.3l12.31 17.03Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://instagram.com/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram profile (opens in a new tab)"
              >
                <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-dot" cx="17.5" cy="6.5" r=".8" />
                </svg>
              </a>
            </li>
          </ul>
          <p className="copy-status" role="status" aria-live="polite">
            {copyStatus}
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <p>© 2026 Sagar Chandpa</p>
          <ul className="footer-social-links" aria-label="Social profiles">
            <li>
              <a
                className="social-link"
                href="https://github.com/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://linkedin.com/in/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <svg className="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10H5.67v8h2.67v-8Zm-.03-2.46a1.55 1.55 0 1 0-3.1 0 1.55 1.55 0 0 0 3.1 0ZM18.34 13.42c0-2.42-1.29-3.55-3.01-3.55a2.6 2.6 0 0 0-2.34 1.28V10h-2.67v8h2.67v-4.17c0-1.1.21-2.17 1.58-2.17 1.35 0 1.37 1.26 1.37 2.24V18h2.4v-4.58Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://x.com/sagarkchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="X profile (opens in a new tab)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.03l-5.5-7.2-6.3 7.2H1.48l8.6-9.83L1 1.5h7.2l4.97 6.57L18.9 1.5Zm-1.29 18.96h2.04L7.49 3.43H5.3l12.31 17.03Z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="social-link"
                href="https://instagram.com/sagarchandpa"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram profile (opens in a new tab)"
              >
                <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-dot" cx="17.5" cy="6.5" r=".8" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
