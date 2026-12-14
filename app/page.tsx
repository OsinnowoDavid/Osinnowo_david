"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const email = "davidadewale151@gmail.com";
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Osinnowo David Adewale",
  alternateName: "David Osinnowo",
  jobTitle: "Software Engineer",
  description:
    "Lagos-based software engineer specializing in React, React Native, TypeScript, Node.js and full-stack product development.",
  email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: "NG",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Lagos State University",
  },
  sameAs: [
    "https://github.com/OsinnowoDavid",
    "https://www.linkedin.com/in/osinnowo-david-4a257b300",
    "https://www.youtube.com/@davidadewale2455",
  ],
  knowsAbout: [
    "Software engineering",
    "React",
    "React Native",
    "TypeScript",
    "Node.js",
    "Full-stack development",
    "Mobile application development",
    "REST APIs",
    "Web3",
    "Three.js",
  ],
};

const roles = [
  {
    title: "Software Engineer",
    company: "Netzence",
    date: "Jun 2025 — Present",
    tags: ["React", "React Native", "TypeScript", "Three.js", "Web3", "Testing"],
    details: [
      "Build and maintain Close Carbon, a climate platform using React, Tailwind CSS, Three.js and Web3, alongside its admin dashboard.",
      "Maintain KlimateRide's rider app in React Native and TypeScript, including trip sharing, booking, live tracking, wallets and SOS features.",
      "Write automated tests for mobile modules and contribute to quality assurance and code reviews.",
    ],
  },
  {
    title: "Team Lead / Software Developer",
    company: "VSave",
    date: "Nov 2024 — Apr 2025",
    tags: ["Leadership"],
    details: [
      "Led the development team and debugged software issues to improve product performance.",
      "Researched and integrated modern technologies to raise project quality.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Borgestech",
    date: "Feb 2024 — Sep 2024",
    tags: ["React Native", "Node.js", "Fintech"],
    details: [
      "Built and maintained Face-card, a fintech mobile app, and the My-Change mobile app.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Lexis Development Ltd",
    date: "Aug 2023 — Jan 2024",
    tags: ["React Native", "Node.js"],
    details: [
      "Developed mobile application solutions for estate management.",
      "Reviewed code and shared constructive feedback with the team.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Bloozon International",
    date: "Jan 2023 — Jul 2023",
    tags: ["React", "React Native", "Expo", "Node.js", "E-commerce"],
    details: [
      "Built and maintained e-commerce web and mobile applications.",
      "Developed front-end and back-end components for multi-platform projects using React Native and Expo.",
    ],
  },
];

const projects = [
  {
    name: "Close Carbon",
    number: "01",
    category: "Climate tech",
    description:
      "A digital platform for real-time emissions monitoring, transparent verification and blockchain-backed incentives that make climate action measurable.",
    tags: ["React", "Three.js", "Web3"],
    links: [{ label: "Visit website", href: "https://www.closecarbon.com" }],
    art: "carbon",
  },
  {
    name: "KlimateRide",
    number: "02",
    category: "Mobility · Mobile",
    description:
      "A ride-hailing experience for riders and drivers, with live trip tracking, in-app wallets and emergency support.",
    tags: ["React Native", "TypeScript", "Testing"],
    links: [
      {
        label: "Rider app",
        href: "https://apps.apple.com/ng/app/klimateride/id6760543950",
      },
      {
        label: "Driver app",
        href: "https://apps.apple.com/ng/app/klimateride-driver/id6760544209",
      },
      { label: "Website", href: "https://klimateride.com" },
    ],
    art: "ride",
  },
  {
    name: "Face-card",
    number: "03",
    category: "Fintech · Mobile",
    description:
      "A fintech app where transactions are authenticated with facial recognition and a personal code.",
    tags: ["React Native", "Fintech"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/facecard/id6448807967",
      },
    ],
    art: "face",
  },
  {
    name: "E-commerce platform",
    number: "04",
    category: "E-commerce · Full stack",
    description:
      "A responsive full-stack store built with React and Node.js, including an automated product-image background remover.",
    tags: ["React", "Node.js", "E-commerce"],
    links: [],
    art: "commerce",
  },
  {
    name: "Cooperative & fintech apps",
    number: "05",
    category: "Fintech · Full stack",
    description:
      "Financial tools for savings, loans, credit-score monitoring and automated interest calculations.",
    tags: ["Node.js", "Fintech"],
    links: [],
    art: "finance",
  },
];

const filters = [
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "Three.js",
  "Web3",
  "Testing",
  "Expo",
  "Fintech",
  "E-commerce",
];

const skills = [
  {
    name: "Web & mobile",
    items: ["TypeScript", "JavaScript", "React", "React Native", "Next.js", "Expo"],
  },
  {
    name: "Backend & APIs",
    items: [
      "Node.js",
      "Hono",
      "Express",
      "REST APIs",
      "WebSockets",
      "Role-based access",
    ],
  },
  {
    name: "Testing & delivery",
    items: ["Jest", "Vitest", "Playwright", "Testing Library", "Docker", "GitHub Actions"],
  },
  {
    name: "Tools & exploring",
    items: ["Three.js", "Web3", "Python", "Cloudflare", "Generative AI"],
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [openRole, setOpenRole] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const visibleRoles = roles.filter(
    (role) => !activeFilter || role.tags.includes(activeFilter),
  );
  const visibleProjects = projects.filter(
    (project) => !activeFilter || project.tags.includes(activeFilter),
  );

  function chooseFilter(filter: string) {
    setActiveFilter((current) => (current === filter ? null : filter));
    setOpenRole(0);
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("https://formspree.io/f/mnpvvjad", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        setStatus("The message could not be sent. Please try again or email me directly.");
        return;
      }

      form.reset();
      setStatus("Thanks for reaching out — your message has been sent.");
    } catch {
      setStatus("A network error stopped your message from sending. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Copy unavailable. Email me at ${email}.`);
    }
  }

  return (
    <div className={`site${dark ? " dark" : ""}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="David Osinnowo home">
          DO<span>.</span>
        </a>
        <nav id="main-nav" className={menuOpen ? "nav-links show" : "nav-links"} aria-label="Main navigation">
          {[
            ["About", "#about"],
            ["Experience", "#experience"],
            ["Work", "#work"],
            ["Skills", "#skills"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
          >
            {dark ? "☼" : "◐"}
          </button>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <Arrow diagonal />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero page-width" id="about">
          <div className="hero-copy">
            <div className="eyebrow"><span className="availability-dot" /> OPEN TO REMOTE WORK & RELOCATION</div>
            <p className="intro">Hey, I&apos;m David Osinnowo.</p>
            <h1>
              I BUILD
              <br />
              <span>FOR THE</span>
              <br />
              <i>real world.</i>
            </h1>
            <p className="hero-description">
              Software engineer making thoughtful web apps, mobile experiences
              and backend systems — from Lagos to wherever you are.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                EXPLORE MY WORK <Arrow diagonal />
              </a>
              <a className="text-link" href="#contact">Get in touch <Arrow /></a>
            </div>
            <div className="hero-footnote"><span>BASED IN LAGOS, NIGERIA</span><span>UTC +1</span></div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image
                src="/david.jpeg"
                alt="David Osinnowo working at his laptop"
                fill
                priority
                sizes="(max-width: 760px) 90vw, 42vw"
                className="portrait"
              />
              <span className="portrait-index">FIG. 01 — DAVID, BUILDING</span>
            </div>
            <div className="orbit-note"><span>✳</span> DESIGN-MINDED<br />ENGINEER</div>
            <div className="visual-caption">Curious by nature.<br />Practical by design.</div>
          </div>
          <div className="hero-stats">
            <div><strong>03<span>+</span></strong><span>YEARS BUILDING</span></div>
            <div><strong>05</strong><span>TEAMS JOINED</span></div>
            <div><strong>03</strong><span>APPS SHIPPED</span></div>
            <div className="stat-note">Good software should feel<br />simple on the surface.</div>
          </div>
        </section>

        <section className="services-band">
          <div className="page-width service-grid">
            <article><span>01 / MOBILE</span><h2>Built to move.</h2><p>React Native and Expo apps designed for everyday use and shipped to the stores.</p></article>
            <article><span>02 / WEB</span><h2>Made to work.</h2><p>Clean, typed React and Next.js interfaces with care for the details.</p></article>
            <article><span>03 / BACKEND</span><h2>Ready to scale.</h2><p>Node.js APIs, real-time features and role-aware systems built for real teams.</p></article>
          </div>
        </section>

        <section className="section page-width" id="experience">
          <div className="section-heading">
            <div><p className="kicker">THE JOURNEY SO FAR</p><h2>Experience<span className="accent">.</span></h2></div>
            <p className="section-aside">A few places where I&apos;ve helped<br />turn ideas into useful software.</p>
          </div>
          <div className="filter-bar">
            <span className="filter-label">FILTER BY</span>
            <div className="filter-chips" aria-label="Filter experience and projects by skill">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? "chip selected" : "chip"}
                  aria-pressed={activeFilter === filter}
                  onClick={() => chooseFilter(filter)}
                >
                  {filter}
                </button>
              ))}
              {activeFilter && <button className="clear-filter" type="button" onClick={() => setActiveFilter(null)}>Clear ×</button>}
            </div>
            <span className="filter-count">{activeFilter ? `${visibleRoles.length} roles · ${visibleProjects.length} projects` : "ALL EXPERIENCE"}</span>
          </div>
          <div className="experience-list">
            {visibleRoles.map((role, index) => {
              const isOpen = openRole === index;
              return (
                <article className={`experience-item${isOpen ? " expanded" : ""}`} key={`${role.company}-${role.title}`}>
                  <button
                    className="experience-button"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenRole(isOpen ? -1 : index)}
                  >
                    <span className="experience-number">0{index + 1}</span>
                    <span className="experience-title"><strong>{role.title}</strong><span>{role.company}</span></span>
                    <span className="experience-date">{role.date}</span>
                    <span className="experience-plus" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="experience-detail">
                      <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                      <div className="tag-row">{role.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    </div>
                  )}
                </article>
              );
            })}
            {visibleRoles.length === 0 && <p className="empty-state">No roles match this skill yet. Try another filter.</p>}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="page-width section">
            <div className="section-heading">
              <div><p className="kicker">SELECTED PROJECTS</p><h2>Things I&apos;ve built<span className="accent">.</span></h2></div>
              <p className="section-aside">From climate action to everyday<br />payments and getting around.</p>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <article className={`project-card ${project.art}`} key={project.name}>
                  <div className="project-art" aria-hidden="true">
                    <span className="art-number">{project.number}</span>
                    {project.art === "carbon" && <div className="carbon-orbit"><i /><i /><i /><b>CC</b></div>}
                    {project.art === "ride" && <div className="route-art"><span>●</span><i /><i /><i /><b>↗</b></div>}
                    {project.art === "face" && <div className="face-art"><div className="face-screen"><span>◉</span><i /><b>SECURE<br />PAYMENT</b></div></div>}
                    {project.art === "commerce" && <div className="shop-art"><span>STUDIO</span><b>GOOD<br />GOODS</b><i>01 — 04</i></div>}
                    {project.art === "finance" && <div className="finance-art"><span>GROW</span><i /><i /><i /><b>↗ 24.8%</b></div>}
                    <span className="art-category">{project.category}</span>
                  </div>
                  <div className="project-info">
                    <div className="project-title-line"><h3>{project.name}</h3><span>{project.number}</span></div>
                    <p>{project.description}</p>
                    <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    {project.links.length > 0 && <div className="project-links">{project.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label} <Arrow diagonal /></a>)}</div>}
                  </div>
                </article>
              ))}
              {visibleProjects.length === 0 && <p className="empty-state">No projects match this skill yet. Try another filter.</p>}
            </div>
          </div>
        </section>

        <section className="section page-width skills-section" id="skills">
          <div className="section-heading">
            <div><p className="kicker">MY TOOLKIT</p><h2>Tools of the trade<span className="accent">.</span></h2></div>
            <p className="section-aside">A flexible toolkit for building<br />from first sketch to shipped product.</p>
          </div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <article className="skill-group" key={group.name}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.name}</h3>
                <div className="tag-row">{group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <div className="contact-copy">
            <p className="kicker">HAVE A GOOD ONE IN MIND?</p>
            <h2>Let&apos;s make<br /><i>it happen.</i></h2>
            <p>I&apos;m available for remote roles, contracts and relocation. Tell me a little about what you&apos;re working on.</p>
            <a className="contact-email" href={`mailto:${email}`}>{email} <Arrow diagonal /></a>
            <div className="social-links">
              <a href="https://github.com/OsinnowoDavid" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              <a href="https://www.linkedin.com/in/osinnowo-david-4a257b300" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href="https://www.youtube.com/@davidadewale2455" target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a>
            </div>
          </div>
          <form className="contact-form" action="https://formspree.io/f/mnpvvjad" method="POST" onSubmit={sendMessage}>
            <label>Your name<input name="name" autoComplete="name" placeholder="How should I address you?" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label>Subject<input name="subject" placeholder="What's this about?" required /></label>
            <label>Your message<textarea name="message" rows={4} placeholder="A little context goes a long way..." required /></label>
            <div className="form-actions"><button className="button button-light" type="submit" disabled={sending}>{sending ? "SENDING…" : <>SEND A MESSAGE <Arrow diagonal /></>}</button><button className="copy-button" type="button" onClick={copyEmail}>Copy email</button></div>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </section>
      </main>

      <footer className="footer page-width">
        <a className="wordmark" href="#top">DO<span>.</span></a>
        <p>Software engineer · Lagos, Nigeria</p>
        <p>Education: Lagos State University, Ojo <span>(2017—2021)</span></p>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
