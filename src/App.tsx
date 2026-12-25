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
  demoUrl?: string;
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
    demoUrl: 'https://sagarchandpa.github.io/resume-builder',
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
                {project.demoUrl || project.sourceUrl ? (
                  <div className="project-links">
                    {project.demoUrl ? (
                      <a
                        className="project-demo-link"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      aria-label={`Open ${project.name} live demo (opens in a new tab)`}
                      title="Open live demo"
                    >
                      <svg className="project-demo-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M2 3.75C2 2.784 2.784 2 3.75 2h16.5c.966 0 1.75.784 1.75 1.75v16.5A1.75 1.75 0 0 1 20.25 22H9.75a.75.75 0 0 1 0-1.5h10.5a.25.25 0 0 0 .25-.25V9h-17v3A.75.75 0 0 1 2 12ZM9 7.5h11.5V3.75a.25.25 0 0 0-.25-.25H9Zm-5.5 0h4v-4H3.75a.25.25 0 0 0-.25.25Z" />
                        <path d="m9.308 14.5l-2.104-2.236a.75.75 0 1 1 1.092-1.028l3.294 3.5a.75.75 0 0 1 0 1.028l-3.294 3.5a.75.75 0 1 1-1.092-1.028L9.308 16H6.09a2.59 2.59 0 0 0-2.59 2.59v2.66a.75.75 0 0 1-1.5 0v-2.66a4.09 4.09 0 0 1 4.09-4.09z" />
                      </svg>
                    </a>
                    ) : null}
                    {project.sourceUrl ? (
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
                    ) : null}
                  </div>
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
                <svg className="github-icon" viewBox="0 0 256 256" aria-hidden="true">
                  <rect width="256" height="256" fill="#242938" rx="60" />
                  <path fill="#fff" d="M128.001 30C72.779 30 28 74.77 28 130.001c0 44.183 28.653 81.667 68.387 94.89c4.997.926 6.832-2.169 6.832-4.81c0-2.385-.093-10.262-.136-18.618c-27.82 6.049-33.69-11.799-33.69-11.799c-4.55-11.559-11.104-14.632-11.104-14.632c-9.073-6.207.684-6.079.684-6.079c10.042.705 15.33 10.305 15.33 10.305c8.919 15.288 23.394 10.868 29.1 8.313c.898-6.464 3.489-10.875 6.349-13.372c-22.211-2.529-45.56-11.104-45.56-49.421c0-10.918 3.906-19.839 10.303-26.842c-1.039-2.519-4.462-12.69.968-26.464c0 0 8.398-2.687 27.508 10.25c7.977-2.215 16.531-3.326 25.03-3.364c8.498.038 17.06 1.149 25.051 3.365c19.087-12.939 27.473-10.25 27.473-10.25c5.443 13.773 2.019 23.945.98 26.463c6.412 7.003 10.292 15.924 10.292 26.842c0 38.409-23.394 46.866-45.662 49.341c3.587 3.104 6.783 9.189 6.783 18.519c0 13.38-.116 24.149-.116 27.443c0 2.661 1.8 5.779 6.869 4.797C199.383 211.64 228 174.169 228 130.001C228 74.771 183.227 30 128.001 30M65.454 172.453c-.22.497-1.002.646-1.714.305c-.726-.326-1.133-1.004-.898-1.502c.215-.512.999-.654 1.722-.311c.727.326 1.141 1.01.89 1.508m4.919 4.389c-.477.443-1.41.237-2.042-.462c-.654-.697-.777-1.629-.293-2.078c.491-.442 1.396-.235 2.051.462c.654.706.782 1.631.284 2.078m3.374 5.616c-.613.426-1.615.027-2.234-.863c-.613-.889-.613-1.955.013-2.383c.621-.427 1.608-.043 2.236.84c.611.904.611 1.971-.015 2.406m5.707 6.504c-.548.604-1.715.442-2.57-.383c-.874-.806-1.118-1.95-.568-2.555c.555-.606 1.729-.435 2.59.383c.868.804 1.133 1.957.548 2.555m7.376 2.195c-.242.784-1.366 1.14-2.499.807c-1.13-.343-1.871-1.26-1.642-2.052c.235-.788 1.364-1.159 2.505-.803c1.13.341 1.871 1.252 1.636 2.048m8.394.932c.028.824-.932 1.508-2.121 1.523c-1.196.027-2.163-.641-2.176-1.452c0-.833.939-1.51 2.134-1.53c1.19-.023 2.163.639 2.163 1.459m8.246-.316c.143.804-.683 1.631-1.864 1.851c-1.161.212-2.236-.285-2.383-1.083c-.144-.825.697-1.651 1.856-1.865c1.183-.205 2.241.279 2.391 1.097" />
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
                <svg className="linkedin-icon" viewBox="0 0 256 256" aria-hidden="true">
                  <rect width="256" height="256" fill="#0a66c2" rx="60" />
                  <path fill="#fff" d="M184.715 217.685h29.27a4 4 0 0 0 4-3.999l.015-61.842c0-32.323-6.965-57.168-44.738-57.168c-14.359-.534-27.9 6.868-35.207 19.228a.32.32 0 0 1-.595-.161V101.66a4 4 0 0 0-4-4h-27.777a4 4 0 0 0-4 4v112.02a4 4 0 0 0 4 4h29.268a4 4 0 0 0 4-4v-55.373c0-15.657 2.97-30.82 22.381-30.82c19.135 0 19.383 17.916 19.383 31.834v54.364a4 4 0 0 0 4 4M38 59.628c0 11.864 9.767 21.626 21.632 21.626c11.862-.001 21.623-9.769 21.623-21.631C81.253 47.761 71.491 38 59.628 38C47.762 38 38 47.763 38 59.627m6.959 158.058h29.307a4 4 0 0 0 4-4V101.66a4 4 0 0 0-4-4H44.959a4 4 0 0 0-4 4v112.025a4 4 0 0 0 4 4" />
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
                <svg className="x-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" aria-hidden="true">
                  <path d="m3 21l7.548-7.548M21 3l-7.548 7.548m0 0L8 3H3l7.548 10.452m2.904-2.904L21 21h-5l-5.452-7.548" />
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
                <svg className="instagram-icon" viewBox="0 0 256 256" aria-hidden="true">
                  <defs>
                    <radialGradient id="footer-instagram-gradient-one" cx="0" cy="0" r="1" gradientTransform="matrix(0 -253.715 235.975 0 68 275.717)" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#fd5" />
                      <stop offset=".1" stopColor="#fd5" />
                      <stop offset=".5" stopColor="#ff543e" />
                      <stop offset="1" stopColor="#c837ab" />
                    </radialGradient>
                    <radialGradient id="footer-instagram-gradient-two" cx="0" cy="0" r="1" gradientTransform="rotate(78.68 -32.69 -16.937) scale(113.412 467.488)" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#3771c8" />
                      <stop offset=".128" stopColor="#3771c8" />
                      <stop offset="1" stopColor="#60f" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="256" height="256" fill="url(#footer-instagram-gradient-one)" rx="60" />
                  <rect width="256" height="256" fill="url(#footer-instagram-gradient-two)" rx="60" />
                  <path fill="#fff" d="M128.009 28c-27.158 0-30.567.119-41.233.604c-10.646.488-17.913 2.173-24.271 4.646c-6.578 2.554-12.157 5.971-17.715 11.531c-5.563 5.559-8.98 11.138-11.542 17.713c-2.48 6.36-4.167 13.63-4.646 24.271c-.477 10.667-.602 14.077-.602 41.236s.12 30.557.604 41.223c.49 10.646 2.175 17.913 4.646 24.271c2.556 6.578 5.973 12.157 11.533 17.715c5.557 5.563 11.136 8.988 17.709 11.542c6.363 2.473 13.631 4.158 24.275 4.646c10.667.485 14.073.604 41.23.604c27.161 0 30.559-.119 41.225-.604c10.646-.488 17.921-2.173 24.284-4.646c6.575-2.554 12.146-5.979 17.702-11.542c5.563-5.558 8.979-11.137 11.542-17.712c2.458-6.361 4.146-13.63 4.646-24.272c.479-10.666.604-14.066.604-41.225s-.125-30.567-.604-41.234c-.5-10.646-2.188-17.912-4.646-24.27c-2.563-6.578-5.979-12.157-11.542-17.716c-5.562-5.562-11.125-8.979-17.708-11.53c-6.375-2.474-13.646-4.16-24.292-4.647c-10.667-.485-14.063-.604-41.23-.604zm-8.971 18.021c2.663-.004 5.634 0 8.971 0c26.701 0 29.865.096 40.409.575c9.75.446 15.042 2.075 18.567 3.444c4.667 1.812 7.994 3.979 11.492 7.48c3.5 3.5 5.666 6.833 7.483 11.5c1.369 3.52 3 8.812 3.444 18.562c.479 10.542.583 13.708.583 40.396s-.104 29.855-.583 40.396c-.446 9.75-2.075 15.042-3.444 18.563c-1.812 4.667-3.983 7.99-7.483 11.488c-3.5 3.5-6.823 5.666-11.492 7.479c-3.521 1.375-8.817 3-18.567 3.446c-10.542.479-13.708.583-40.409.583c-26.702 0-29.867-.104-40.408-.583c-9.75-.45-15.042-2.079-18.57-3.448c-4.666-1.813-8-3.979-11.5-7.479s-5.666-6.825-7.483-11.494c-1.369-3.521-3-8.813-3.444-18.563c-.479-10.542-.575-13.708-.575-40.413s.096-29.854.575-40.396c.446-9.75 2.075-15.042 3.444-18.567c1.813-4.667 3.983-8 7.484-11.5s6.833-5.667 11.5-7.483c3.525-1.375 8.819-3 18.569-3.448c9.225-.417 12.8-.542 31.437-.563zm62.351 16.604c-6.625 0-12 5.37-12 11.996c0 6.625 5.375 12 12 12s12-5.375 12-12s-5.375-12-12-12zm-53.38 14.021c-28.36 0-51.354 22.994-51.354 51.355s22.994 51.344 51.354 51.344c28.361 0 51.347-22.983 51.347-51.344c0-28.36-22.988-51.355-51.349-51.355zm0 18.021c18.409 0 33.334 14.923 33.334 33.334c0 18.409-14.925 33.334-33.334 33.334s-33.333-14.925-33.333-33.334c0-18.411 14.923-33.334 33.333-33.334" />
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
