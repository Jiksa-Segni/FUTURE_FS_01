import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { createRoot } from "react-dom/client";
import {
  Menu,
  X,
  Code2,
  BriefcaseBusiness,
  Mail,
  MapPin,
  ArrowUpRight,
  Cpu,
  Network,
  Wrench,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Atom,
  Server,
  Braces,
  FileCode2,
  Palette,
  Monitor,
  Layers,
  GitBranch,
  Database,
  Send,
} from "lucide-react";
import "./styles.css";

const socials = {
  github: "https://github.com/jiksa-segni",
  linkedin: "https://linkedin.com/in/jiksa-segni-6a1a9a30a",
  telegram: "https://t.me/N_i_rgb_ye",
  email: "mailto:jiksasegni21@gmail.com",
};
const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Services"],
  ["projects", "Projects"],
  ["experience", "Experience"],
];

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "Express.js", "Python"],
  },
  {
    icon: GitBranch,
    title: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    icon: Braces,
    title: "Currently Learning",
    items: ["TypeScript"],
  },
];

const technologyIcons = {
  React: Atom,
  HTML: FileCode2,
  CSS: Palette,
  Git: GitBranch,
  GitHub: Code2,
  TypeScript: Braces,
  "React.js": Atom,
  "Next.js": Layers,
  "JavaScript ES6+": Braces,
  HTML5: FileCode2,
  CSS3: Palette,
  "Responsive Design": Monitor,
  JavaScript: Braces,
  Python: Code2,
  "Component-Based UI": Layers,
  "Problem Solving": Wrench,
  "Node.js": Server,
  "Express.js": Network,
  "REST API Fundamentals": Database,
  "Git / GitHub": GitBranch,
  Arduino: Cpu,
  MATLAB: Code2,
  Multisim: Network,
  "VS Code": Code2,
  "System Troubleshooting": Wrench,
};

const technologyColors = {
  "React.js": "#61dafb",
  "Next.js": "#f5f5f5",
  "JavaScript ES6+": "#f7df1e",
  HTML5: "#e34f26",
  CSS3: "#1572b6",
  "Responsive Design": "#a78bfa",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  "Component-Based UI": "#a78bfa",
  "Problem Solving": "#f59e0b",
  "Node.js": "#83cd29",
  "Express.js": "#e5e7eb",
  "REST API Fundamentals": "#38bdf8",
  "Git / GitHub": "#f05032",
  Arduino: "#00979d",
  MATLAB: "#f27022",
  Multisim: "#f59e0b",
  "VS Code": "#23a8f2",
  "System Troubleshooting": "#a3e635",
};

const projects = [
  {
    title: "Addis Eats",
    type: "Restaurant Platform",
    image: "/images/addis-eats.png",
    desc: "A full-stack restaurant platform for browsing a menu, managing a cart, completing checkout, and handling restaurant operations.",
    features: [
      "Menu browsing and category filtering",
      "Dish details and cart management",
      "Checkout and form validation",
      "Authentication and admin workflows",
    ],
    stack: ["React", "Node.js", "Express.js"],
    github: "https://github.com/Jiksa-Segni/Addis-Eats-next-day45-js",
    liveDemo: "http://addis-eats-restaurant2.vercel.app/",
  },
  {
    title: "The Broken Door",
    type: "AI-Assisted Short Film",
    desc: "An AI-assisted short film inspired by a personal experience, combining Amharic narration, English subtitles, and a documented Python production workflow.",
    features: [
      "Seven-scene cinematic story",
      "Structured storyboard and schema validation",
      "Modular image, video, narration, and music stages",
      "Responsible AI-use disclosure",
    ],
    stack: ["Python", "JSON Schema", "AI-assisted production"],
    github: "https://github.com/Jiksa-Segni/heritage-short",
    preview: true,
  },
  {
    title: "Personal Portfolio",
    type: "Portfolio Website",
    image: "/images/personal-portfolio.jpg",
    desc: "A responsive portfolio built with React and Vite to present my background, technical skills, experience, and selected work.",
    features: [
      "Responsive portfolio layout",
      "Project and skills showcase",
      "Experience and education timeline",
      "EmailJS contact form",
    ],
    stack: ["React", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/Jiksa-Segni/FUTURE_FS_01",
  },
  {
    title: "Enllite for All",
    type: "E-Learning Platform",
    image: "/images/enllite-for-all.svg",
    desc: "An e-learning platform developed during a front-end development internship with responsive interfaces and role-based access.",
    features: [
      "Responsive front-end components",
      "Student, Instructor, Admin and Parent roles",
      "React-based interface development",
    ],
    stack: ["React", "HTML", "CSS"],
  },
  {
    title: "Fingerprint-Based Voting System",
    type: "Final Year Project",
    image: "/images/fingerprint-voting.svg",
    desc: "A university final-year project combining a React frontend, Laravel backend and Arduino fingerprint authentication.",
    features: [
      "Fingerprint verification",
      "Role-based access",
      "Biometric authentication",
      "Hardware and software integration",
    ],
    stack: ["React", "Laravel", "Arduino"],
  },
];

const certificates = [
  "Computer Hardware and Software Maintenance — Arba Minch University",
  "Programming Fundamentals & Data Analysis — Udacity",
  "Dereja Academy Accelerator Program — Employability & Job Readiness",
  "Entrepreneurial Attitude & Competency Program — Arba Minch University",
];

function App() {
  const [open, setOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const pointerRef = useRef({ x: 50, y: 50 });
  const close = () => setOpen(false);
  const fallbackEmailBody = [
    `Name: ${formData.from_name.trim()}`,
    `Email: ${formData.from_email.trim()}`,
    "",
    formData.message.trim(),
  ].join("\n");
  const fallbackEmailHref = `${socials.email}?subject=${encodeURIComponent(
    formData.subject.trim() || "Portfolio contact",
  )}&body=${encodeURIComponent(fallbackEmailBody)}`;

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setFormErrors((previous) => ({ ...previous, [name]: "" }));
    if (formStatus === "error") {
      setFormStatus("idle");
      setFormMessage("");
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    const trimmedData = Object.fromEntries(
      Object.entries(formData).map(([name, value]) => [name, value.trim()]),
    );
    const errors = {};

    if (trimmedData.from_name.length < 2) {
      errors.from_name = "Enter a name with at least 2 characters.";
    }
    if (!/^\S+@\S+\.\S+$/.test(trimmedData.from_email)) {
      errors.from_email = "Enter a valid email address.";
    }
    if (trimmedData.subject.length < 3) {
      errors.subject = "Enter a subject with at least 3 characters.";
    }
    if (trimmedData.message.length < 10) {
      errors.message = "Enter a message with at least 10 characters.";
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormStatus("error");
      setFormMessage("Please correct the highlighted fields and try again.");
      return;
    }

    setFormStatus("sending");
    setFormMessage("");

    try {
      const emailjsConfig = {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
        templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      };
      const missingConfig = Object.entries(emailjsConfig)
        .filter(([, value]) => !value)
        .map(([name]) => name);

      if (missingConfig.length > 0) {
        throw new Error(`Missing EmailJS configuration: ${missingConfig.join(", ")}`);
      }

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          ...trimmedData,
          reply_to: trimmedData.from_email,
        },
        { publicKey: emailjsConfig.publicKey },
      );

      setFormStatus("success");
      setFormMessage("Your message has been sent successfully!");
      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
      setFormErrors({});
    } catch (error) {
      const errorStatus = error?.status ?? "network";
      const errorDetails = error?.text || error?.message || String(error);
      console.error("EmailJS error:", {
        status: errorStatus,
        text: error?.text,
        message: error?.message,
      });
      setFormStatus("error");
      setFormMessage(
        import.meta.env.DEV
          ? `EmailJS error (${errorStatus}): ${errorDetails}`
          : "Sorry, your message could not be sent. Please try again.",
      );
    }
  };

  useEffect(() => {
    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      pointerRef.current = { x, y };
    };

    let frameId;
    const tick = () => {
      setPointer((current) => {
        const target = pointerRef.current;
        const dx = (target.x - current.x) * 0.11;
        const dy = (target.y - current.y) * 0.11;
        return { x: current.x + dx, y: current.y + dy };
      });
      frameId = requestAnimationFrame(tick);
    };

    const sections = [...document.querySelectorAll("main section[id]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { threshold: [0.25, 0.45, 0.7], rootMargin: "-10% 0px -15% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    frameId = requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      className="app"
      style={{ "--pointer-x": `${pointer.x}%`, "--pointer-y": `${pointer.y}%` }}
    >
      <header className="nav">
        <a href="#home" className="logo" onClick={close}>
          <span className="logo-mark">J</span>
          <span className="logo-name">
            JIKSA <b>SEGNI</b>
          </span>
        </a>
        <button
          className="menu"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          className={open ? "links open" : "links"}
          aria-label="Main navigation"
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={close}
              className={activeSection === id ? "active" : ""}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="hire mobile-hire" onClick={close}>
            Contact Me <ArrowUpRight size={14} />
          </a>
        </nav>
        <a href="#contact" className="hire header-hire">
          Let's talk <ArrowUpRight size={14} />
        </a>
      </header>

      <main>
        <section
          id="home"
          className={`hero ${activeSection === "home" ? "active" : ""}`}
        >
          <div className="hero-photo" aria-hidden="true">
            <img src="/profile.jpg" alt="" />
          </div>
          <div className="hero-content">
            <div className="hero-intro">
              <p className="hero-kicker">HI THERE!</p>
              <h1>
                I am <span>Jiksa</span>
                <br />
                Segni<span className="hero-caret">|</span>
              </h1>
              <p className="hero-role">
                Full-Stack Developer <span>|</span> AI &amp; Data Science Enthusiast
              </p>
              <p className="hero-summary">
                I build reliable, user-focused web applications and bring an
                engineering mindset to solving practical problems. I am
                especially interested in AI, machine learning, and data science.
              </p>
              <div className="hero-actions">
                <a className="hero-button" href="#contact">
                  Hire Me <ArrowUpRight size={16} />
                </a>
                <a className="hero-button hero-button-secondary" href="#projects">
                  View Projects <ExternalLink size={15} />
                </a>
              </div>
            </div>
            <div className="hero-photo-note">
              <span className="hero-photo-ring">
                <i></i>
              </span>
              <span>DESIGN · DEVELOPMENT · ENGINEERING</span>
            </div>
          </div>
          <div className="hero-bottom">
            <a href={socials.email}>
              <strong>Email</strong>
              <span>jiksasegni21@gmail.com</span>
            </a>
            <div>
              <strong>Focus</strong>
              <span>Software Development</span>
            </div>
            <div>
              <strong>Location</strong>
              <span>Addis Ababa, Ethiopia</span>
            </div>
            <a className="hero-scroll" href="#about">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          id="about"
          className={`section about ${activeSection === "about" ? "active" : ""}`}
        >
          <div className="about-profile">
            <div className="about-photo">
              <img src="/profile.jpg" alt="Portrait of Jiksa Segni" />
              <span className="about-photo-caption">
                JIKSA SEGNI · SOFTWARE DEVELOPER
              </span>
            </div>
            <div className="about-details">
              <span className="about-eyebrow">WHO AM I?</span>
              <h2>
                I'm Jiksa Segni, a Full-Stack Developer and Electrical &amp;
                Computer Engineer.
              </h2>
              <p>
                I hold a BSc in Electrical and Computer Engineering from Arba
                Minch University, where I built a strong foundation in computing
                and problem-solving.
              </p>
              <p>
                My experience includes building responsive React interfaces and
                full-stack web applications. I am especially interested in
                artificial intelligence, machine learning, and data science.
              </p>
              <div className="about-facts">
                <div>
                  <strong>Name:</strong>
                  <span>Jiksa Segni</span>
                </div>
                <div>
                  <strong>From:</strong>
                  <span>Addis Ababa, Ethiopia</span>
                </div>
                <div>
                  <strong>Degree:</strong>
                  <span>Electrical & Computer Engineering</span>
                </div>
                <div>
                  <strong>Email:</strong>
                  <a href={socials.email}>jiksasegni21@gmail.com</a>
                </div>
              </div>
              <a
                className="hero-button cv-button"
                href="/Jiksa_Segni_Cv.pdf"
                download="Jiksa_Segni_Cv.pdf"
              >
                Download CV <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section
          id="skills"
          className={`section skills ${activeSection === "skills" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>02 / SERVICES</span>
            <h2>
              My <em>Services.</em>
            </h2>
            <p>
              Practical development and engineering skills to take ideas from
              concept to a working digital product.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <article className="skill" key={title}>
                <Icon className="skill-icon" />
                <h3>{title}</h3>
                <div>
                  {items.map((x) => {
                    const TechIcon = technologyIcons[x] || Code2;
                    return (
                      <span className="technology-chip" key={x}>
                        <TechIcon
                          aria-hidden="true"
                          style={{
                            "--tech-color": technologyColors[x] || "#43d3a5",
                          }}
                        />
                        {x}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className={`section projects ${activeSection === "projects" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>03 / MY PROJECTS</span>
            <h2>
              Things I've <em>built.</em>
            </h2>
            <p>
              Selected projects that reflect my experience across frontend,
              backend, hardware and software integration.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project" key={p.title}>
                <div className="project-top">
                  <span>0{i + 1}</span>
                  <span>{p.type}</span>
                </div>
                <div className={`project-preview${p.preview ? " project-preview-art" : ""}`}>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`${p.title} project preview`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-art" aria-label={`${p.title}, an AI-assisted short film`}>
                      <span>AI-ASSISTED SHORT FILM</span>
                      <strong>The Broken Door</strong>
                    </div>
                  )}
                  {p.image && <span className="preview-label">PROJECT PREVIEW</span>}
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.features.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {p.stack.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {p.liveDemo && (
                      <a href={p.liveDemo} target="_blank" rel="noreferrer">
                        Live Demo <ExternalLink size={13} />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        GitHub <Code2 size={13} />
                      </a>
                    )}
                    {!p.liveDemo && !p.github && (
                      <span className="private">
                        Project details available on request
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className={`section experience ${activeSection === "experience" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>04 / EXPERIENCE</span>
            <h2>
              Where I've <em>grown.</em>
            </h2>
          </div>
          <div className="timeline">
            <article>
              <div className="date">07/2026 — PRESENT</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>INTERNSHIP</span>
                <h3>Intern</h3>
                <h4>IBT College of Canada, Full Stack Developer</h4>
                <p>
                  Currently completing an internship at IBT College of Canada.
                </p>
              </div>
            </article>
            <article>
              <div className="date">07/2024 — 10/2024</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>INTERNSHIP</span>
                <h3>Front-End Developer</h3>
                <h4>Everlink Digital Technologies PLC · Addis Ababa</h4>
                <p>
                  Designed and implemented responsive front-end components using
                  React.js, HTML and CSS. Contributed to the Enllite for All
                  e-learning platform supporting Students, Instructors, Admins
                  and Parents.
                </p>
                <div className="chips">
                  <span>React.js</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>
              </div>
            </article>
            <article>
              <div className="date">2021 — 2025</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>ACADEMIC</span>
                <h3>BSc Electrical & Computer Engineering</h3>
                <h4>Arba Minch University</h4>
                <p>
                  Graduated with 78% and received Academic Excellence
                  recognition. Built software and engineering projects across
                  the program.
                </p>
              </div>
            </article>
            <article>
              <div className="date">SAM-UP</div>
              <div className="dot"></div>
              <div className="timeline-card">
                <span>ACADEMIC SUPPORT</span>
                <h3>Student Tutor</h3>
                <h4>Arba Minch University</h4>
                <p>
                  Provided academic support and peer learning assistance to a
                  group of university students through the SAM-UP program.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          className={`section education ${activeSection === "education" ? "active" : ""}`}
        >
          <div className="section-head">
            <span>05 / EDUCATION & CERTIFICATES</span>
            <h2>
              Always <em>learning.</em>
            </h2>
          </div>
          <div className="edu-grid">
            <div className="edu-main">
              <GraduationCap />
              <small>2021 — 2025</small>
              <h3>BSc Electrical and Computer Engineering</h3>
              <p>Arba Minch University · Computer Engineering specialization</p>
              <strong>78% · Academic Excellence</strong>
            </div>
            <div className="certs">
              {certificates.map((c, i) => (
                <div className="cert" key={c}>
                  <span>0{i + 1}</span>
                  <p>{c}</p>
                  <ChevronDown size={14} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className={`section contact ${activeSection === "contact" ? "active" : ""}`}
        >
          <div className="contact-box">
            <div className="contact-copy">
              <span className="contact-eyebrow">LET'S CONNECT</span>
              <h2>
                Have a project or opportunity?
                <br />
                <em>Let's make it happen.</em>
              </h2>
              <p>
                I'm open to conversations about software development,
                collaboration, and new opportunities. Send me a message
                and let's discuss what we can build together.
              </p>
              <a className="hero-button contact-cta" href={socials.email}>
                Email me <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="contact-form-column">
              <form className="contact-form" onSubmit={handleFormSubmit}>
                <h3>Send Me a Message</h3>
                <p>I'd love to hear from you. Fill out the form below.</p>

                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="from_name"
                    placeholder="Enter your name"
                    value={formData.from_name}
                    onChange={handleFormChange}
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    aria-invalid={Boolean(formErrors.from_name)}
                    aria-describedby={formErrors.from_name ? "contact-name-error" : undefined}
                    required
                  />
                  {formErrors.from_name && <span className="field-error" id="contact-name-error">{formErrors.from_name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="from_email"
                    placeholder="Enter your email"
                    value={formData.from_email}
                    onChange={handleFormChange}
                    autoComplete="email"
                    maxLength={254}
                    aria-invalid={Boolean(formErrors.from_email)}
                    aria-describedby={formErrors.from_email ? "contact-email-error" : undefined}
                    required
                  />
                  {formErrors.from_email && <span className="field-error" id="contact-email-error">{formErrors.from_email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    value={formData.subject}
                    onChange={handleFormChange}
                    minLength={3}
                    maxLength={150}
                    aria-invalid={Boolean(formErrors.subject)}
                    aria-describedby={formErrors.subject ? "contact-subject-error" : undefined}
                    required
                  />
                  {formErrors.subject && <span className="field-error" id="contact-subject-error">{formErrors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    rows="5"
                    value={formData.message}
                    onChange={handleFormChange}
                    minLength={10}
                    maxLength={3000}
                    aria-invalid={Boolean(formErrors.message)}
                    aria-describedby={formErrors.message ? "contact-message-error" : undefined}
                    required
                  />
                  {formErrors.message && <span className="field-error" id="contact-message-error">{formErrors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="contact-submit"
                  disabled={formStatus === "sending"}
                >
                  {formStatus === "sending" ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </button>

                {formMessage && (
                  <p
                    className={`form-feedback ${formStatus}`}
                    role={formStatus === "error" ? "alert" : "status"}
                    aria-live="polite"
                  >
                    {formMessage}
                  </p>
                )}
                {formStatus === "error" && Object.keys(formErrors).length === 0 && (
                  <a className="form-email-fallback" href={fallbackEmailHref}>
                    Open your email app instead
                  </a>
                )}
              </form>

              <div className="contact-details">
                <a className="contact-detail" href={socials.email}>
                  <span className="contact-icon">
                    <Mail size={17} />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <small>jiksasegni21@gmail.com</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail"
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <BriefcaseBusiness size={17} />
                  </span>
                  <span>
                    <strong>LinkedIn</strong>
                    <small>Connect with Jiksa Segni</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail"
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Code2 size={17} />
                  </span>
                  <span>
                    <strong>GitHub</strong>
                    <small>Explore my code and projects</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <a
                  className="contact-detail telegram-contact"
                  href={socials.telegram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Send size={17} />
                  </span>
                  <span>
                    <strong>Telegram</strong>
                    <small>@N_i_rgb_ye</small>
                  </span>
                  <ArrowUpRight className="contact-arrow" size={16} />
                </a>

                <div className="contact-detail contact-location">
                  <span className="contact-icon">
                    <MapPin size={17} />
                  </span>
                  <span>
                    <strong>Location</strong>
                    <small>Addis Ababa, Ethiopia</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <a href="#home" className="logo footer-logo">
            <span className="logo-mark">J</span>
            <span className="logo-name">
              JIKSA <b>SEGNI</b>
            </span>
          </a>
          <p>
            Software Developer &amp; Computer Engineer
            <br />
            Building thoughtful digital experiences.
          </p>
          <a className="footer-email" href={socials.email}>
            jiksasegni21@gmail.com <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jiksa Segni</span>
          <nav aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#skills">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <span className="footer-location">
            <MapPin size={13} /> Addis Ababa, Ethiopia
          </span>
        </div>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
