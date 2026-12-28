import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const skillGroups = [
  {
    name: "Frontend",
    skills: [
      { name: "HTML", description: "Structures clear, semantic web pages." },
      { name: "CSS", description: "Styles responsive layouts and visual details." },
      { name: "JavaScript", description: "Adds interaction and dynamic behavior." },
      { name: "React", description: "Builds interfaces from reusable components." },
    ],
  },
  {
    name: "Backend & CMS",
    skills: [
      { name: "Python", description: "Powers backend logic and web applications." },
      { name: "Flask", description: "Creates lightweight Python web apps and APIs." },
      { name: "PHP", description: "Builds server-side features for websites." },
      { name: "Django", description: "A Python framework for full-stack web apps." },
      { name: "MySQL", description: "Stores and queries structured application data." },
    ],
  },
  {
    name: "Tools & Design",
    skills: [
      { name: "Figma", description: "Designs wireframes and interactive prototypes." },
      { name: "UI/UX", description: "Shapes intuitive, accessible user experiences." },
      { name: "Git", description: "Tracks changes and supports version control." },
      { name: "GitHub", description: "Hosts code and supports collaboration." },
    ],
  },
  {
    name: "Programming Languages",
    skills: [
      { name: "C", description: "Practices core programming and problem-solving." },
      { name: "Java", description: "Applies object-oriented programming concepts." },
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "AgroMart Nepal",
    type: "Agricultural E-commerce Website",
    description:
      "An e-commerce website concept focused on agricultural products and online shopping.",
    tech: ["Web Development", "E-commerce"],
    githubUrl: "https://github.com/umesh2154/Agrovet-E_commerce",
  },
  {
    number: "02",
    name: "Sathi Food & Liquor",
    type: "E-commerce Website",
    description:
      "An e-commerce project for presenting food and liquor products online.",
    tech: ["E-commerce", "Web Development"],
    githubUrl: "https://github.com/umesh2154/E_Sathi",
  },
  {
    number: "03",
    name: "Expense Tracking Web Application",
    type: "Web Application",
    description:
      "A web application project focused on tracking and managing expenses.",
    tech: ["Web Application"],
    githubUrl: "https://github.com/umesh2154/ExpensesTss",
  },
  {
    number: "04",
    name: "Student Management System",
    type: "Management System",
    description:
      "A project designed to organize and manage student-related information.",
    tech: ["Management System"],
    githubUrl: "https://github.com/umesh2154/Student-Management-System",
  },
];

const services = [
  {
    number: "01",
    category: "FRONTEND DEVELOPMENT",
    title: "Responsive websites",
    description:
      "I can help shape your idea into a clear, responsive website for a portfolio, personal project, or small business. I focus on thoughtful page structure, polished styling, and useful JavaScript interactions so it feels comfortable to use on both phones and larger screens.",
    tools: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    number: "02",
    category: "BACKEND DEVELOPMENT",
    title: "Web apps & data",
    description:
      "When a project needs more than a static page, I can help build a Python web-app foundation with Django or Flask. That can include connecting forms and basic application flows, organizing data with MySQL, and keeping the code clear enough to maintain and improve.",
    tools: ["Python", "Django", "Flask", "MySQL"],
  },
  {
    number: "03",
    category: "DESIGN & POLISH",
    title: "UI/UX improvements",
    description:
      "I can help make an existing idea easier to understand and use by refining its layout, navigation, and visual details. I use Figma to explore screens and Git with GitHub to track changes as the design and implementation come together.",
    tools: ["Figma", "UI/UX", "Git", "GitHub"],
  },
];

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a href="#home" className="logo" aria-label="Umesh Phuyal - home">
        <span className="logo-mark" aria-hidden="true">UP</span>
        <span className="logo-name">umesh<span>.</span></span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk <span>↗</span>
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          BCA student <span className="availability-divider">/</span> Django developer
        </div>

        <p className="eyebrow">NAMASTE, I'M UMESH</p>

        <h1>
          Umesh <span>Phuyal.</span>
        </h1>

        <h2>
          I build things for the <span>web.</span>
        </h2>

        <p className="hero-description">
          I'm a passionate web development learner interested in building
          useful, creative and user-friendly web applications using Python
          and Django.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>

          <a
            href="/Umeshphuyal-CV.pdf"
            className="secondary-button resume-button"
            target="_blank"
            rel="noopener"
            title="Opens resume preview in a new tab"
          >
            View &amp; download my resume <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="hero-location">
          <span>⌖</span> Bhaktapur, Nepal
        </div>

        <div className="hero-stack" aria-label="Main technologies">
          <span>Python</span>
          <span>Django</span>
          <span>Flask</span>
          <span>React</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow"></div>
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="cyber-orbit cyber-orbit-one" aria-hidden="true">
          <span>0x01</span>
        </div>

        <div className="cyber-orbit cyber-orbit-two" aria-hidden="true">
          <span>{"<WEB />"}</span>
        </div>

        <div className="profile-card">
          <img
            src="/profile.webp"
            alt="Umesh Phuyal"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="profile-fallback">UP</div>
        </div>

        <div className="floating-card floating-top">
          <span className="code-icon">{"</>"}</span>
          <div>
            <strong>Web Developer</strong>
            <small>Python / Django / React</small>
          </div>
        </div>

        <div className="floating-card floating-bottom">
          <span className="sparkle">✦</span>
          <div>
            <strong>Portfolio Projects</strong>
            <small>Ideas brought to the web</small>
          </div>
        </div>

        <div className="code-panel" aria-label="Django portfolio template code sample">
          <div className="code-panel-header">
            <span className="code-dots"><i></i><i></i><i></i></span>
            <span>portfolio.html</span>
            <span className="code-panel-tag">DJANGO</span>
          </div>

          <code>
            <span className="code-muted">{"{% extends "}</span>
            <span className="code-string">"base.html"</span>
            <span className="code-muted">{" %}"}</span>
            <br />
            <span className="code-muted">{"{% block "}</span>
            <span className="code-keyword">content</span>
            <span className="code-muted">{" %}"}</span>
            <br />
            <span className="code-tag">{"<h1>"}</span>
            <span>Umesh Phuyal</span>
            <span className="code-tag">{"</h1>"}</span>
            <br />
            <span className="code-tag">{"<p>"}</span>
            <span>Web developer</span>
            <span className="code-tag">{"</p>"}</span>
            <br />
            <span className="code-muted">{"{% endblock %}"}</span>
          </code>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <h3>
            A curious mind with a passion for
            <span> technology.</span>
          </h3>

          <p>
            Hello! I'm Umesh Phuyal, a BCA student from Nepal with an interest
            in web development and programming. I enjoy learning new
            technologies and creating practical web-based projects.
          </p>

          <p>
            My current focus is on Python, Django and backend development.
            I believe in continuous learning, improving my skills and turning
            ideas into useful digital experiences.
          </p>

          <a href="#contact" className="text-link">
            Let's connect <span>↗</span>
          </a>
        </div>

        <div className="about-info">
          <div className="info-card">
            <span className="info-icon">⌨</span>
            <div>
              <small>AREA OF INTEREST</small>
              <strong>Web Development</strong>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">✧</span>
            <div>
              <small>BACKEND TECHNOLOGY</small>
              <strong>Python & Django</strong>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">⌖</span>
            <div>
              <small>LOCATION</small>
              <strong>Bhaktapur, Nepal</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [focusedSkill, setFocusedSkill] = useState(null);

  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">WHAT I'VE BUILT WITH</p>
        <h2>My <span>Toolkit</span></h2>
        <p className="section-description">
          Explore the tools and technologies I use to build for the web.
        </p>
      </div>

      <div className="skill-groups">
        {skillGroups.map((group, groupIndex) => (
          <section
            className="skill-group"
            key={group.name}
            aria-labelledby={`skill-group-${groupIndex}`}
          >
            <h3 className="skill-group-title" id={`skill-group-${groupIndex}`}>
              {group.name}
            </h3>

            <div className="skills-grid">
              {group.skills.map((skill, index) => {
                const isSelected = selectedSkill === skill.name;
                const isExpanded =
                  isSelected ||
                  hoveredSkill === skill.name ||
                  focusedSkill === skill.name;

                const descriptionId = `skill-description-${groupIndex}-${index}`;

                return (
                  <button
                    className={`skill-card${isSelected ? " is-selected" : ""}`}
                    key={skill.name}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={descriptionId}
                    aria-describedby={descriptionId}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() =>
                      setHoveredSkill((current) =>
                        current === skill.name ? null : current
                      )
                    }
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        setFocusedSkill(skill.name);
                      }
                    }}
                    onBlur={() =>
                      setFocusedSkill((current) =>
                        current === skill.name ? null : current
                      )
                    }
                    onClick={() =>
                      setSelectedSkill(isSelected ? null : skill.name)
                    }
                  >
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="skill-name">{skill.name}</span>

                    <span className="skill-arrow" aria-hidden="true">
                      {isSelected ? "−" : "↗"}
                    </span>

                    <span className="skill-description" id={descriptionId}>
                      {skill.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      className="section services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="section-heading">
        <p className="eyebrow">HOW I CAN CONTRIBUTE</p>
        <h2 id="services-heading">What I Can <span>Help With</span></h2>
        <p className="section-description">
          I enjoy bringing ideas to life by combining thoughtful design with
          practical web development.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-top">
              <span className="service-number">{service.number}</span>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>

            <p className="service-category">{service.category}</p>
            <h3>{service.title}</h3>
            <p className="service-description">{service.description}</p>

            <ul className="service-tools" aria-label={`${service.title} skills`}>
              {service.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <a className="services-cta" href="#contact">
        Have a project in mind? Let's talk <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2>My <span>Projects</span></h2>
        <p className="section-description">
          Some projects included in my portfolio.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-external">↗</span>
            </div>

            <div className="project-symbol">{"{ }"}</div>

            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tags">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-links">
              {project.githubUrl ? (
                <a
                  className="project-github-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub repository <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="project-github-placeholder">
                  GitHub link
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="section-heading">
        <p className="eyebrow">MY JOURNEY</p>
        <h2>Education <span>Background</span></h2>
      </div>

      <div className="education-list">
        <div className="education-item">
          <div className="timeline-dot"></div>
          <div className="education-content">
            <span className="education-year">2023 – Present</span>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>Nepal Mega College</p>
          </div>
          <span className="education-status">Ongoing</span>
        </div>

        <div className="education-item">
          <div className="timeline-dot"></div>
          <div className="education-content">
            <span className="education-year">2020 – 2022</span>
            <h3>Secondary Education Examination</h3>
            <p>Viswa Niketan Secondary School</p>
            <p className="education-result">CGPA: 3.22</p>
          </div>
          <span className="education-status">Completed</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submission, setSubmission] = useState({
    status: "idle",
    message: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmission({ status: "sending", message: "" });

    try {
      const API_URL = "https://portfolio-1-f9f7.onrender.com";

      // First request: obtain a CSRF token from Django.
      const csrfResponse = await fetch(`${API_URL}/api/csrf/`, {
        method: "GET",
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error(
          "Could not start the secure contact form. Please try again."
        );
      }

      const csrfData = await csrfResponse.json();
      const csrfToken = csrfData.csrfToken;

      if (!csrfToken) {
        throw new Error(
          "Could not verify the contact form. Please refresh and try again."
        );
      }

      // Second request: submit the contact form.
      const response = await fetch(`${API_URL}/api/contact/`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      let result;

      try {
        result = await response.json();
      } catch (error) {
        if (error instanceof SyntaxError) {
          throw new Error(
            "The server returned an invalid response. Please try again later."
          );
        }
        throw error;
      }

      if (!response.ok) {
        const firstValidationError = Object.values(
          result.errors ?? {}
        ).flat()[0]?.message;

        throw new Error(
          firstValidationError ??
            result.error ??
            "Your message could not be sent. Please try again."
        );
      }

      form.reset();

      setSubmission({
        status: "success",
        message: result.message || "Thanks! Your message has been sent.",
      });
    } catch (error) {
      setSubmission({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-card">
        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's build something <span>great.</span>
        </h2>

        <p>
          Have an idea, opportunity or just want to say hello? Feel free
          to get in touch.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                maxLength="150"
                required
              />
            </label>

            <label>
              Your email
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength="254"
                required
              />
            </label>
          </div>

          <label>
            Subject
            <input name="subject" maxLength="200" required />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="5"
              maxLength="5000"
              required
            />
          </label>

          <button
            className="primary-button"
            type="submit"
            disabled={submission.status === "sending"}
          >
            {submission.status === "sending"
              ? "Sending..."
              : "Send message"}
            <span>↗</span>
          </button>

          <p
            className={`form-feedback ${submission.status}`}
            aria-live="polite"
            role={submission.status === "error" ? "alert" : "status"}
          >
            {submission.message}
          </p>
        </form>

        <div className="contact-details">
          <div>
            <small>EMAIL</small>
            <a href="mailto:phuyalumesh152@gmail.com">
              phuyalumesh152@gmail.com
            </a>
          </div>

          <div>
            <small>PHONE</small>
            <a href="tel:9745957843">9745957843</a>
          </div>

          <div>
            <small>LOCATION</small>
            <strong>Bhaktapur, Nepal</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#home" className="logo" aria-label="Back to home">
          <span className="logo-mark" aria-hidden="true">UP</span>
          <span className="logo-name">umesh<span>.</span></span>
        </a>

        <nav className="footer-socials" aria-label="Connect with Umesh">
          <span className="footer-socials-title">
            Connect us <span aria-hidden="true">↗</span>
          </span>

          <a
            href="https://www.instagram.com/umesh_phuyal/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="social-icon instagram-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.8"
                r="0.8"
                fill="currentColor"
                stroke="none"
              />
            </svg>
            Instagram <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://www.linkedin.com/in/umesh-phuya2062/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="social-icon linkedin-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
              <path d="M8 10v6M8 7.5v.1M12 16v-6m0 2.5a2.5 2.5 0 0 1 5 0V16" />
            </svg>
            LinkedIn <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://github.com/umesh2154"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="social-icon github-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
            </svg>
            GitHub <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://wa.me/9779745957843"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="social-icon whatsapp-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />
              <path d="M9 8.5c.6 2.8 2.2 4.4 5 5l1-1 2 .8" />
            </svg>
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </div>

      <div className="footer-credit">
        <p>
          Designed & built by Umesh Phuyal · Web developer & lifelong learner.
        </p>
      </div>
    </footer>
  );
}

function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!ring || !dot) return undefined;

    function handlePointerMove(event) {
      if (event.pointerType === "touch") return;

      const position = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

      ring.style.transform = position;
      dot.style.transform = position;

      ring.classList.add("is-visible");
      dot.classList.add("is-visible");
    }

    function handlePointerOver(event) {
      if (event.pointerType === "touch") return;

      const target = event.target;

      if (
        target instanceof Element &&
        target.closest("a, button, input, textarea, select, [role='button']")
      ) {
        ring.classList.add("is-hovering");
      } else {
        ring.classList.remove("is-hovering");
      }
    }

    function hideCursor() {
      ring.classList.remove("is-visible", "is-hovering");
      dot.classList.remove("is-visible");
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("pointerleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" ref={ringRef}></span>
      <span className="custom-cursor-dot" ref={dotRef}></span>
    </div>
  );
}

export default function App() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
