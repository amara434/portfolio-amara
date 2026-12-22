import { useEffect, useState } from "react";
import "./App.css";

const projects = [
  { number: "01", title: "RightVitals", description: "US-based medical billing and practice management platform with reusable components and API integrations.", tags: ["React.js", "Laravel", "APIs"], accent: "project-purple", url: "" },
  { number: "02", title: "TalkingMe", description: "Full-stack platform with a speech-to-text OpenAI/Gemini customer support chatbot.", tags: ["Next.js", "Node.js", "AI"], accent: "project-orange", url: "https://talkingme.wtbyte.com" },
  { number: "03", title: "CocoCookies", description: "Responsive e-commerce web platform with polished storefront and shopping experiences.", tags: ["React.js", "Frontend", "E-commerce"], accent: "project-green", url: "https://cococookies.co.uk" },
  { number: "04", title: "LMS Platform", description: "Role-based student and admin learning management dashboards with multi-user workflows.", tags: ["React.js", "Next.js", "MongoDB"], accent: "project-orange", url: "https://lms.wtbyte.com" },
  { number: "05", title: "Ilmland", description: "Educational platform frontend built as a responsive, accessible web experience.", tags: ["React.js", "UI", "Responsive"], accent: "project-purple", url: "https://ilmland.wtbyte.com" },
  { number: "06", title: "Trading Platforms", description: "Frontend development for live trading and gaming platforms including Monkey Tilt and Pip Arena.", tags: ["React.js", "Frontend", "UI"], accent: "project-green", url: "https://monkeytilt.com" },
  { number: "07", title: "Speech Translation App", description: "A web application for speech translation, delivering accessible multilingual communication through a polished interface.", tags: ["React.js", "Speech", "Translation"], accent: "project-purple", url: "https://speech-translation-app-delta.vercel.app/" },
  { number: "08", title: "Expense Weather App", description: "A web app combining expense tracking with local weather information in one convenient dashboard.", tags: ["React.js", "Finance", "Weather"], accent: "project-orange", url: "https://expense-weather-app.vercel.app/" },
];

const skills = [
  ["Frontend", ["React.js", "Next.js", "TypeScript", "Tailwind CSS"]],
  ["Backend", ["Node.js", "Laravel", "Express.js", "REST APIs"]],
  ["AI & Tools", ["OpenAI", "Gemini", "MongoDB", "PostgreSQL"]],
];

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="brand" href="#home" aria-label="Amara Siraj home">
          <span className="brand-mark">AS</span><span className="brand-name">Amara Siraj</span>
        </a>
        <button className={`menu-button ${menuOpen ? "open" : ""}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Hire me</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow reveal"><i /> Open for freelance projects</p>
              <h1 className="reveal">Amara<br /><span>Siraj</span></h1>
              <p className="hero-role reveal">Full-Stack Developer<span className="typing-cursor">|</span></p>
              <p className="hero-intro reveal">I don't just write code. I build websites and web apps that solve real business problems, and make them look great while doing it.</p>
              <div className="hero-actions reveal">
                <a className="button button-primary" href="#work"><span aria-hidden="true">▣</span> View my projects</a>
                <a className="button button-whatsapp" href="https://wa.me/923265589751" target="_blank" rel="noreferrer"><span className="whatsapp-mark">◉</span> Chat on WhatsApp</a>
              </div>
            </div>
            <div className="hero-visual reveal" aria-label="Abstract developer portrait">
              <div className="code-window">
                <div className="window-bar"><i /><i /><i /><span>developer.js</span></div>
                <div className="code-lines">
                  <span><b>const</b> amara = {"{"}</span>
                  <span>&nbsp;&nbsp;role: <em>"Full-Stack Developer"</em>,</span>
                  <span>&nbsp;&nbsp;education: <em>"BS Software Eng. (VU)"</em>,</span>
                  <span>&nbsp;&nbsp;city: <em>"Islamabad"</em>,</span>
                  <span>&nbsp;&nbsp;stack: [<em>"Next.js"</em>, <em>"React"</em>,</span>
                  <span>&nbsp;&nbsp;&nbsp;&nbsp;<em>"Node.js"</em>, <em>"PostgreSQL"</em>],</span>
                  <span>&nbsp;&nbsp;openForWork: <strong>true</strong></span>
                  <span>{"}"};</span>
                </div>
              </div>
              <span className="tech-badge badge-react"><i /> React</span>
              <span className="tech-badge badge-node"><i /> Node.js</span>
              <span className="tech-badge badge-next"><i /> Next.js</span>
            </div>
          </div>
          <div className="hero-footer reveal">
            <div className="location"><span>Based in</span><strong>Islamabad, Pakistan</strong></div>
            <a className="scroll-cue" href="#about" aria-label="Scroll to about"><span>Scroll to explore</span><b>↓</b></a>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-label reveal">01 / About</div>
          <div className="about-grid">
            <h2 className="reveal">Design-minded.<br />Code-driven.</h2>
            <div className="about-copy reveal">
              <p>I build and ship production web applications, specializing in React.js and Next.js frontends alongside Node.js and Laravel backends.</p>
              <p>I also integrate AI into live products, including OpenAI and Gemini-powered support chatbots with speech-to-text voice experiences for real users.</p>
              <p>Bachelor of Science in Software Engineering, Virtual University of Pakistan (Expected 2027).</p>
              <a className="text-link" href="#contact">Let's work together <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading reveal"><div className="section-label">02 / What I do</div><h2>Services</h2></div>
          <div className="services-grid">
            <article className="service-card reveal"><span>01</span><h3>Frontend Development</h3><p>Responsive, accessible web experiences built with React.js, Next.js, and modern UI systems.</p></article>
            <article className="service-card reveal"><span>02</span><h3>Full-Stack Applications</h3><p>Production-ready features, REST APIs, and database integrations with Node.js.</p></article>
            <article className="service-card reveal"><span>03</span><h3>AI Integrations</h3><p>Practical OpenAI and Gemini-powered experiences, including voice-enabled support chatbots.</p></article>
          </div>
        </section>

        <section className="skills-section section" id="skills" aria-label="Skills">
          <div className="skills-grid">
            {skills.map(([title, items]) => (
              <div className="skill-column reveal" key={title as string}>
                <h3>{title as string}</h3>
                <ul>{(items as string[]).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading reveal"><div className="section-label">03 / Selected work</div><h2>Featured projects</h2></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.title}>
                <div className={`project-preview ${project.accent}`}>
                  <div className="preview-window">
                    <div className="preview-top"><i /><i /><i /></div>
                    <div className="preview-body"><div className="preview-sidebar" /><div className="preview-content"><b /><div className="preview-chart"><i /><i /><i /><i /><i /><i /><i /></div></div></div>
                  </div>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-info">
                  <div><h3>{project.title}</h3><p>{project.description}</p></div>
                  <div className="project-meta">
                    <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    {project.url ? (
                      <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title}`}><ArrowIcon /></a>
                    ) : (
                      <span className="project-link" aria-hidden="true"><ArrowIcon /></span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-label reveal">04 / Experience</div>
          <div className="experience-grid">
            <h2 className="reveal">Where I've worked.</h2>
            <div className="timeline reveal">
              <div className="timeline-row"><span>Sep 2025 — Present</span><div><h3>Full Stack Developer</h3><p>RMB · Islamabad</p></div></div>
              <div className="timeline-row"><span>Apr 2025 — May 2026</span><div><h3>Full Stack Developer</h3><p>Webtronix · Islamabad</p></div></div>
              <div className="timeline-row"><span>Jan 2024 — Mar 2025</span><div><h3>Frontend Developer</h3><p>Alpha Squad · Islamabad</p></div></div>
              <div className="timeline-row"><span>Jan 2023 — Dec 2023</span><div><h3>UI/Frontend Developer</h3><p>Freelance · Remote</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow">Have a project in mind?</p>
            <h2>Let's build something<br /><span>great together.</span></h2>
            <a className="button button-light" href="mailto:uamara434@gmail.com">uamara434@gmail.com <ArrowIcon /></a>
            <p className="contact-details">Islamabad, Pakistan · +92 326 5589751 · Open to remote & onsite roles</p>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span className="brand-mark">AS</span><span className="brand-name">Amara Siraj</span></a>
        <p>© {new Date().getFullYear()} Umm E Amara</p>
        <div className="socials"><a href="https://github.com/amara434" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/amara-siraj-74b961247/" target="_blank" rel="noreferrer">LinkedIn</a></div>
      </footer>
    </div>
  );
}

export default App;
