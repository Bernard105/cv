import React from "react";
const posts = [
  {
    title: 'Quotation',
    date: '2026-2-4',
    dateLabel: '4 February 2026',
    category: 'Summary',
    description: (
      <>
        A resilient and resourceful career-switcher with a self-taught background and formal
        training at VTC. Adaptable across roles, proactive in learning, and persistent when
        facing unfamiliar challenges.
        <br />
        <br />
        “I may not know everything yet, but I will always find a way to get the job done.”
      </>
    ),
  },
  {
    title: 'Core strengths',
    date: '2026-2-4',
    dateLabel: '4 February 2026',
    category: 'Skills',
    description: (
      <>
        • AI-assisted problem solving in software development
        <br />• Computer and networking fundamentals
        <br />• Multi-language and framework adaptability
        <br />• Independent learning for unfamiliar tasks
        <br />• Real-world debugging and feature implementation
        <br />• Persistence through complex technical challenges
      </>
    ),
  },
];

const works = [
  {
    title: 'Minesweeper',
    year: '2025',
    tech: 'C++',
    description: 'Dự án dò bom được viết bằng C++.',
    image: '/minesweeper.png',
    link: 'https://github.com/Bernard105/Minesweeper',
    alt: 'Minesweeper',
  },
  {
    title: 'FormPHP',
    year: '2026',
    tech: 'HTML/CSS/PHP',
    description: 'Form được viết bằng HTML/CSS/PHP.',
    image: 'https://resume-eight-orpin-87.vercel.app/form-img.jpg',
    link: 'https://github.com/Bernard105/form-php',
    alt: 'FormPHP',
  },
  {
    title: 'Demo Struct',
    year: '2025',
    tech: 'C++',
    description: 'Dự án được viết bằng C++.',
    image: '/structimg.png',
    link: 'https://github.com/Bernard105/demoStruct',
    alt: 'Demo Struct',
  },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Bernard105',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.02c0 4.425 2.865 8.18 6.839 9.504.5.093.682-.217.682-.483 0-.237-.009-.866-.014-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.467-1.11-1.467-.908-.62.069-.608.069-.608 1.003.071 1.531 1.034 1.531 1.034.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.338-2.22-.254-4.555-1.113-4.555-4.951 0-1.093.39-1.987 1.029-2.687-.103-.254-.446-1.276.098-2.66 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.748-1.026 2.748-1.026.546 1.384.203 2.406.1 2.66.64.7 1.028 1.594 1.028 2.687 0 3.848-2.338 4.694-4.566 4.943.359.31.679.923.679 1.86 0 1.342-.012 2.423-.012 2.753 0 .268.18.58.688.481A10.02 10.02 0 0 0 22 12.02C22 6.484 17.523 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=taireactjsdev@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/feed/?trk=guest_homepage-basic_google-one-tap-submit',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M6.94 6.5A2.19 2.19 0 1 1 7 2.12a2.19 2.19 0 0 1-.06 4.38zM4.5 21.5h4.9V8.9H4.5v12.6zM11.2 8.9h4.7v1.72h.07c.65-1.23 2.23-2.52 4.6-2.52 4.92 0 5.83 3.24 5.83 7.45v5.95h-4.9v-5.27c0-1.26-.02-2.88-1.76-2.88-1.76 0-2.03 1.37-2.03 2.79v5.36h-4.9V8.9z" />
      </svg>
    ),
  },
  {
    label: 'Leetcode',
    href: 'https://leetcode.com/progress/',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M16.102 17.93l-2.697 2.694a2.89 2.89 0 0 1-4.09 0l-3.94-3.936a2.89 2.89 0 0 1 0-4.09l5.97-5.965a2.89 2.89 0 0 1 4.09 0l2.12 2.118a1 1 0 1 1-1.414 1.414l-2.12-2.118a.89.89 0 0 0-1.262 0L6.79 14.016a.89.89 0 0 0 0 1.262l3.94 3.936a.89.89 0 0 0 1.262 0l2.697-2.694a1 1 0 1 1 1.414 1.41z" />
        <path d="M12.49 6.96a1 1 0 0 1 0-1.414l1.366-1.365a4.89 4.89 0 0 1 6.912 0 4.89 4.89 0 0 1 0 6.912l-5.072 5.066a1 1 0 1 1-1.414-1.414l5.072-5.066a2.89 2.89 0 0 0 0-4.084 2.89 2.89 0 0 0-4.084 0L13.904 6.96a1 1 0 0 1-1.414 0z" />
        <path d="M8.5 12.5h7a1 1 0 1 1 0 2h-7a1 1 0 1 1 0-2z" />
      </svg>
    ),
  },
];

function App() {
  return (
    <>
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="#">
            <span className="dev-icon" aria-hidden="true" title="Dev">
              👨‍💻
            </span>
            <span className="brand-name">Trần Mạnh Tài</span>
          </a>

          <button className="nav-toggle" aria-label="Open menu" type="button">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className="nav-links">
            <li><a className="nav-link" href="#works">Skill</a></li>
            <li><a className="nav-link" href="#blog">Experience</a></li>
            <li><a className="nav-link" href="#contact">Contract</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero container" id="top">
          <div className="hero-left">
            <h1 className="hero-title">
              Hi, I am Trần Mạnh Tài,
              <br />
              Fullstack Developer
            </h1>
            <p className="hero-desc">
              Resilient. Tenacious. Relentless. An underdog working toward a normal life and a
              hard-earned dream career.
            </p>

            <a className="btn-primary" href="#" download>
              Download Resume
            </a>
          </div>

          <div className="hero-right">
            <div className="avatar-ring">
              <img
                className="avatar"
                src="https://avatars.githubusercontent.com/u/101389458?v=4"
                alt="Avatar"
              />
            </div>
          </div>
        </section>

        <section className="recent-posts" id="blog">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Recent posts</h2>
              <a className="view-all hover-link" href="#">View all</a>
            </div>

            <div className="post-grid">
              {posts.map((post) => (
                <article className="card post-card" key={post.title}>
                  <h3 className="card-title hover-title">{post.title}</h3>
                  <div className="meta">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                    <span className="dot">|</span>
                    <span>{post.category}</span>
                  </div>
                  <p className="card-desc">{post.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="featured-works container" id="works">
          <h2 className="section-title">Featured works</h2>

          {works.map((work) => (
            <div className="work-card" key={work.title}>
              <div className="work-thumb">
                <a href={work.link} target="_blank" rel="noreferrer">
                  <img src={work.image} alt={work.alt} />
                </a>
              </div>

              <div className="work-info">
                <h3 className="work-title hover-title">{work.title}</h3>
                <div className="work-meta">
                  <span className="badge">{work.year}</span>
                  <span className="muted">{work.tech}</span>
                </div>
                <p className="work-desc">{work.description}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-inner">
          <div className="socials">
            {socials.map((social) => (
              <a
                key={social.label}
                className="social hover-link"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="copyright">
            I look forward to the opportunity to further discuss how my skills and experience can
            contribute to your team. Thank you for your time and consideration.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
