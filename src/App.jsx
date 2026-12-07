import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Briefcase, GraduationCap, Command, CircleDot, Settings2,
  X, Menu, Github, Linkedin, Mail
} from "lucide-react";

const technologies = [
  { name: "INFORMATICA IDMC & MDM", type: "ETL & DATA QUALITY", color: "#263d85", mark: "INFORMATICA", detail: "Building dependable ingestion, integration and data-quality workflows across enterprise systems." },
  { name: "SNOWFLAKE", type: "CLOUD DATA PLATFORM", color: "#29b5e8", mark: "❄", detail: "Designing scalable cloud data warehouses, optimized transformations and analytics-ready data models." },
  { name: "DATABRICKS", type: "LAKEHOUSE & SPARK", color: "#ff3621", mark: "▱", detail: "Working with lakehouse patterns, distributed processing and reliable data transformation pipelines." },
  { name: "MICROSOFT AZURE", type: "CLOUD INFRASTRUCTURE", color: "#1688d4", mark: "A", detail: "Creating cloud-native data solutions and connecting services into maintainable data platforms." },
  { name: "PYTHON", type: "DATA & AUTOMATION", color: "#3776ab", mark: "Py", detail: "Writing clean data engineering scripts, PySpark transformations, API integrations and automated quality checks." },
];

const capabilities = [
  ["01", "ETL / ELT", "Reliable ingestion and transformation across complex source systems.", "workflow"],
  ["02", "CLOUD DATA", "Scalable lakehouse and warehouse foundations built for your team.", "cloud"],
  ["03", "DATA QUALITY", "Observable pipelines with trusted, tested, documented datasets.", "database"],
  ["04", "DATA MODELING", "Well-structured models that make information easier to use.", "layers"],
  ["05", "WEB DEVELOPMENT", "Fast, responsive websites and clean interactive interfaces built with modern web tools.", "terminal"],
];

const workExperience = [
  {
    period: "JUNE 2025 - PRESENT ",
    role: "Data Engineer",
    organization: "Cognizant",
    summary: "Designing and migrating enterprise data pipelines from legacy SASDI workflows to Informatica IDMC, managing taskflow orchestration, SQL reconciliation, and Azure DevOps CI/CD deployments.",
    tags: ["Informatica IDMC", "Azure DevOps", "SQL", "CI/CD", "SNOWFLAKE", "Python"],
  },
  {
    period: "NOV 2024 - DECEMBER 2024",
    role: "Business Analyst Intern",
    organization: "Unified Mentor Private Limited",
    summary: "Worked as a Business Analyst Intern at Unified Mentor Pvt. Ltd., analyzing data, identifying trends, and generating actionable insights. Developed KPI dashboards using Tableau and Excel, prepared reports, and supported business process improvements.",
    tags: ["Tableau", "Power BI", "Data Storytelling"],
  },
  {
    period: "MAY 2024 - JUNE 2024",
    role: "Data Operator",
    organization: "Flipkart",
    summary: "Worked as a Senior Assistant (Data Operator) at Flipkart, managing and processing large datasets while ensuring data accuracy and operational efficiency. Developed strong data management, attention to detail, and teamwork skills in a fast-paced environment.",
    tags: ["Flipkart Flow", "Data Management", "Operational Efficiency", "Teamwork"],
  },
];

const educationList = [
  {
    period: "2022 - 2025",
    degree: "Bachelor's Degree in Computer Science with Data Analytics ",
    institution: "Nallamuthu Gounder Mahalingam College",
  },
  {
    period: "2026 - 2028",
    degree: "Master's Degree in Computer Application with Artificial Intelligence and Data Science (MCA)",
    institution: "Manipal University, Jaipur",
  },
];

const projects = [
  {
    number: "01",
    title: "SASDI TO IDMC Migration & Pipeline Modernization",
    type: "INFORMATICA IDMC · AZURE DEVOPS · DATA MIGRATION · CI/CD · SQL · ORCHESTRATION",
    description: "Re-engineering legacy data workflows into reusable, parameter-driven Informatica IDMC pipelines with automated CI/CD deployment.",
    details: {
      heading: "IDMC Migration Project",
      technologies: "Informatica Intelligent Data Management Cloud (IDMC), Azure DevOps, CI/CD, SQL",
      highlights: [
        {
          label: "Migration & Re-engineering",
          text: "Analyzed existing SASDI logic and re-engineered mappings, workflows, and taskflows in Informatica IDMC, maintaining functional parity and data integrity throughout the migration.",
        },
        {
          label: "Dynamic Parameterization",
          text: "Implemented reusable, parameter-driven pipelines by configuring parameter files for source and target connections, file paths, and filter conditions across Development, QA, and Production environments.",
        },
        {
          label: "Workflow Orchestration",
          text: "Designed and managed end-to-end taskflow orchestration, including execution dependencies, pipeline sequencing, and error-handling mechanisms to ensure reliable data processing.",
        },
        {
          label: "CI/CD Automation",
          text: "Configured and maintained Azure DevOps CI/CD pipelines to automate IDMC deployments, enabling consistent, version-controlled releases across multiple environments.",
        },
        {
          label: "Data Validation & Reconciliation",
          text: "Performed source-to-target count reconciliation and data validation, identifying and resolving data mismatches, transformation issues, and load failures to maintain migration accuracy.",
        },
        {
          label: "Team Collaboration & Knowledge Sharing",
          text: "Collaborated with project management on task planning and workload coordination, while conducting knowledge transfer sessions on orchestration workflows, taskflow dependencies, and pipeline logic.",
        },
      ],
    },
  },
  {
    number: "02",
    title: "REFEREE VISION – BASKETBALL REFEREEING RESOURCE PLATFORM",
    type: "React.js · Vite · JavaScript · Tailwind CSS · Material UI · React Router",
    description: "Developed and enhanced a responsive website for Referee Vision, a platform providing basketball referees and coaches with access to essential officiating resources and learning materials.",
    details: {
      heading: "Referee Vision – Basketball Refereeing Resource Platform",
      technologies: "React.js, Vite, JavaScript, Tailwind CSS, Material UI, React Router",
      url: "https://www.refereevision.com",
      urlLabel: "www.refereevision.com",
      highlights: [
        "Developed a responsive and user-friendly interface for seamless navigation across devices.",
        "Organized basketball rulebooks, instructional videos, webinars, and game-situation analysis resources.",
        "Created structured sections for books, presentations, videos, and other learning materials.",
        "Improved website navigation, layout, and overall user experience.",
        "Integrated interactive UI components to make content discovery easier.",
        "Enhanced the website design while maintaining its core purpose of supporting basketball referees and coaches.",
      ],
    },
  },
  {
    number: "03",
    title: "WEATHER PREDICTION APP",
    type: "HTML · CSS · JAVASCRIPT",
    description: "Weather Prediction App is used to predict the weather condition for daily activities.",
    details: {
      heading: "Weather Prediction App",
      technologies: "HTML, CSS, JavaScript",
      summary: "Developed a Weather Prediction App using HTML, CSS, and JavaScript to help users plan daily activities through weather forecasts. Created as part of the GeeksforGeeks Solving for India Hackathon 2023 under the Weather theme.",
    },
  },
  {
    number: "04",
    title: "FINANCIAL PERFORMANCE DASHBOARD",
    type: "TABLEAU · EXCEL",
    description: "Developed an interactive Tableau Dashboard to analyze a company’s financial performance, track key financial metrics, and visualize business insights to support data-driven decision-making.",
    details: {
      heading: "Financial Performance Dashboard",
      technologies: "Tableau, Excel",
      summary: "Developed an interactive Tableau Dashboard to analyze and visualize a company’s financial performance through key financial metrics. Designed a user-friendly interface to help stakeholders make informed business decisions, incorporating dynamic filter actions for enhanced data exploration.",
    },
  },
];

function SnowflakeLogo({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g stroke="#29b5e8" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 7v14M32 43v14M25 13l7 6 7-6M25 51l7-6 7 6" />
        <path d="M10.35 19.5l12.12 7M41.53 37.5l12.12 7M12.06 27.6l8.67-3.4-1.45-9.2M51.94 36.4l-8.67 3.4 1.45 9.2" />
        <path d="M53.65 19.5l-12.12 7M22.47 37.5l-12.12 7M44.72 15l-1.45 9.2 8.67 3.4M19.28 49l1.45-9.2-8.67-3.4" />
      </g>
      <path d="M32 25.5L38.5 32 32 38.5 25.5 32z" stroke="#29b5e8" strokeWidth="3.6" strokeLinejoin="round" />
    </svg>
  );
}

function DatabricksLogo({ size = 50 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 8L10 20.5 32 33 54 20.5 32 8z" stroke="#ff3621" strokeWidth="4.2" strokeLinejoin="round" />
      <path d="M10 31.5L32 44 54 31.5" stroke="#ff3621" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 42.5L32 55 54 42.5" stroke="#ff3621" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AzureLogo({ size = 50 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="azureA" x1="16" y1="10" x2="36" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#114a8b" />
          <stop offset="100%" stopColor="#0669bc" />
        </linearGradient>
        <linearGradient id="azureB" x1="28" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3ccbf4" />
          <stop offset="100%" stopColor="#0078d4" />
        </linearGradient>
      </defs>
      <path d="M23.5 10h13L18.5 54H6.5L23.5 10z" fill="url(#azureA)" />
      <path d="M36.5 10L57.5 54H35l-9-11h16.5L28 19.5 36.5 10z" fill="url(#azureB)" />
    </svg>
  );
}

function PythonLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pyBlue" x1="14" y1="12" x2="72" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#387eb8" />
          <stop offset="100%" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="pyYellow" x1="38" y1="44" x2="96" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe052" />
          <stop offset="100%" stopColor="#ffc331" />
        </linearGradient>
      </defs>
      <path
        d="M54.3 9c-23.3 0-21.8 10.1-21.8 10.1l.03 10.5H54.7v3.1H23.7S8.8 31 8.8 54.4c0 23.4 13 22.6 13 22.6h7.8V66.1s-.4-13 12.8-13h22s12.4.2 12.4-12V21.1S78.7 9 54.3 9zm-12.2 7c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z"
        fill="url(#pyBlue)"
      />
      <path
        d="M55.7 101c23.3 0 21.8-10.1 21.8-10.1l-.03-10.5H55.3v-3.1h31s14.9 1.7 14.9-21.7c0-23.4-13-22.6-13-22.6h-7.8v10.9s.4 13-12.8 13h-22s-12.4-.2-12.4 12v20s-1.9 12.1 22.5 12.1zm12.2-7c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"
        fill="url(#pyYellow)"
      />
    </svg>
  );
}

function TechMark({ item }) {
  if (item.name === "SNOWFLAKE") return <SnowflakeLogo size={54} />;
  if (item.name === "DATABRICKS") return <DatabricksLogo size={48} />;
  if (item.name === "MICROSOFT AZURE") return <AzureLogo size={48} />;
  if (item.name === "PYTHON") return <PythonLogo size={48} />;
  return <img className="info-mark-img" src="/informatica-logo.png" alt="Informatica logo" />;
}

export default function App() {
  const [activeTech, setActiveTech] = useState(null);
  const [activeCapability, setActiveCapability] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const email = "sukiragavpm@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const navItems = ["Expertise", "About", "Experience", "Work", "Contact"];
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Home">
            <span className="brand-square" />
            <span>SUKI RAGAV P M<br /><small>DATA & WEB ENGINEERING</small></span>
          </a>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>
            ))}
          </nav>
          <div className="topbar-right">
            <span>DATA & WEB DEV <b>+</b><small>CLOUD · ETL · FULL-STACK WEB</small></span>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="hero-title-wrap">
              <span className="script hero-script">Cloud</span>
              <h1>DATA ENGINEER<span className="hero-role-sub"><b>&amp;</b> WEBSITE DEVELOPER</span></h1>
            </div>
            <p className="hero-subtitle">BUILDING RELIABLE DATA SYSTEMS.<br /><strong>CRAFTING MODERN WEBSITES.</strong></p>
            <div className="orbit-dots" aria-hidden="true">
              {Array.from({ length: 16 }).map((_, i) => <i key={i} />)}
            </div>
            <svg className="orbit-bezier" viewBox="0 0 110 80" fill="none" aria-hidden="true">
              <path d="M16 14C46 16 70 40 72 68" stroke="#c3c8c9" strokeWidth="1.2" />
              <line x1="6" y1="14" x2="26" y2="14" stroke="#c3c8c9" strokeWidth="1" />
              <circle cx="6" cy="14" r="2.2" fill="#f6f7f4" stroke="#9aa0a6" strokeWidth="1" />
              <circle cx="26" cy="14" r="2.2" fill="#f6f7f4" stroke="#9aa0a6" strokeWidth="1" />
              <rect x="13.5" y="11.5" width="5" height="5" fill="#f6f7f4" stroke="#9aa0a6" strokeWidth="1" />
              <rect x="69.5" y="65.5" width="5" height="5" fill="#f6f7f4" stroke="#9aa0a6" strokeWidth="1" />
            </svg>
            <motion.div className="orbit-arrow" animate={{ rotate: [0, 6, -5, 0], y: [0, -4, 0] }} transition={{ duration: 5, repeat: Infinity }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 3L21 10.5L13 13.5L10 21.5L4 3Z" fill="#171a20" />
              </svg>
            </motion.div>
          </div>

          <motion.div className="floating-chip chip-informatica" whileHover={{ y: -9, rotate: -2, scale: 1.04 }}>
            <span className="chip-caption">Data integration</span>
            <div className="chip-inner"><img className="info-logo-img" src="/informatica-logo.png" alt="Informatica logo" /><b>Informatica</b></div>
          </motion.div>
          <motion.div className="floating-chip chip-snow" whileHover={{ y: -9, rotate: 2, scale: 1.04 }}>
            <span className="chip-caption">Cloud warehouse</span>
            <div className="chip-inner snow-inner"><SnowflakeLogo size={46} /><b>Snowflake</b></div>
          </motion.div>

          <div className="portrait-stage">
            <div className="portrait-backdrop" />
            <div className="portrait-frame">
              <img src="/profile.jpg" alt="Your profile portrait" onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("portrait-placeholder"); }} />
              <div className="portrait-fallback"><span>YOUR<br />PHOTO</span><small>Replace public/profile.jpg</small></div>
            </div>
            <motion.div className="code-window" initial={{ rotate: 5, y: 10 }} animate={{ rotate: 5, y: [10, 0, 10] }} transition={{ duration: 6, repeat: Infinity }}>
              <div className="window-dots"><i /><i /><i /></div>
              <code>source_data<br />quality_rules<br />trusted_layer<br />analytics_ready</code>
              <div className="mini-bars"><i /><i /><i /><i /><i /></div>
            </motion.div>
            <motion.div className="what-card" whileHover={{ y: -5 }}>
              <small>WHAT I DO</small>
              {["ETL / ELT", "CLOUD DATA", "DATA QUALITY", "ANALYTICS", "WEB DEV"].map((x, i) => <span key={x}><b>{i + 1}</b>{x}</span>)}
            </motion.div>
            <div className="availability-tag"><span /> AVAILABLE FOR<br /> DATA & WEB PROJECTS</div>
          </div>

          <div className="tool-dock" aria-hidden="true">
            <Command size={12} />
            <span className="dock-plus">+</span>
            <CircleDot size={11} />
            <Settings2 size={11} />
          </div>

          <motion.aside className="intro-card" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25 }}>
            <div className="intro-card-top"><span><i /><i /><i /></span><small>ABOUT ME.TXT</small></div>
            <p className="intro-lead">Data Engineer at Cognizant & Freelance Web Developer passionate about building reliable data solutions and responsive websites.</p>
            <p className="intro-muted">Curiosity, consistency, and thoughtful engineering are at the center of everything I build.</p>
            <strong>Keep learning.<br />Keep building.<br />Keep improving.</strong>
            <ArrowUpRight className="intro-arrow" size={20} />
          </motion.aside>
          <div className="hero-footnote"><b>＋</b><span>ENGINEERING IS<br />THINKING MADE<br /><strong>RELIABLE.</strong></span></div>
        </section>

        <section className="technology-section" id="expertise">
          <div className="section-heading">
            <span className="eyebrow">01 / CORE STACK</span>
            <h2>TECHNOLOGIES I USE TO BUILD AT<br />SCALE.</h2>
          </div>
          <div className="tech-grid">
            {technologies.map((item) => (
              <motion.button className="tech-card" key={item.name} onClick={() => setActiveTech(item)} whileHover={{ y: -8 }} whileTap={{ scale: .98 }}>
                <div className="tech-mark"><TechMark item={item} /></div>
                <small>{item.type}</small>
                <h3>{item.name}</h3>
                <div className="tech-card-bottom"><span>VIEW CAPABILITY</span><ArrowUpRight size={17} /></div>
              </motion.button>
            ))}
          </div>
          <AnimatePresence>
            {activeTech && (
              <motion.div className="tech-detail" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                <div><span className="eyebrow">PLATFORM / CAPABILITY</span><h3>{activeTech.name}</h3><p>{activeTech.detail}</p></div>
                <button onClick={() => setActiveTech(null)} aria-label="Close detail"><X size={20} /></button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section className="expertise-section">
          <div className="expertise-intro">
            <span className="script">What I build</span>
            <h2>FROM RAW DATA<br />TO REAL IMPACT.</h2>
            <p>I design platforms that make data easier to move, trust, understand, and use—without adding unnecessary complexity.</p>
          </div>
          <div className="capability-list">
            {capabilities.map((item, index) => (
              <button className={activeCapability === index ? "capability active" : "capability"} key={item[0]} onClick={() => setActiveCapability(index)}>
                <b>{item[0]}</b><span><strong>{item[1]}</strong><small>{item[2]}</small></span><ArrowUpRight size={18} />
              </button>
            ))}
            <div className="capability-detail"><span>SELECTED FOCUS</span><strong>{capabilities[activeCapability][1]}</strong><p>{capabilities[activeCapability][2]}</p></div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-grid">
            <div className="about-heading">
              <span className="eyebrow">02 / ABOUT ME</span>
              <span className="script">Who I am</span>
              <h2>DATA ENGINEER &<br />WEBSITE DEVELOPER.</h2>
            </div>
            <div className="about-body">
              <p className="about-lead">
                I am a Data Engineer currently working at Cognizant, with 2+ years of professional experience, and a freelance Website Developer driven by my passion for building clean, responsive, and user-friendly web experiences.
              </p>
              <p>
                On the data engineering side, I specialize in building reliable ETL/ELT workflows, cloud data platforms, and automated CI/CD pipelines using Informatica IDMC, Snowflake, Databricks, Azure, SQL, and Python.
                As a website developer, I translate ideas into fast, thoughtfully structured websites using modern front-end technologies.
              </p>
              <p>
                Alongside my professional career, I pursue website development as a freelance and personal interest, transforming ideas into functional, visually appealing websites using modern frontend technologies.
              </p>
              <div className="about-tags">
                <span>DATA ENGINEERING</span>
                <span>ETL & CLOUD PIPELINES</span>
                <span>WEBSITE DEVELOPMENT</span>
                <span>CI/CD & AUTOMATION</span>
              </div>
            </div>
          </div>

          <div className="quote-stats">
            <div className="quote-panel"><span>“</span><p>Good engineering—whether in data pipelines or on the web—is invisible when it works and invaluable when people rely on it.</p></div>
            <div className="stats-panel">
              <div><strong>2+</strong><small>YEARS OF<br />EXPERIENCE</small></div>
              <div><strong>COGNIZANT</strong><small>CURRENTLY<br />WORKING AT</small></div>
              <div><strong>DATA + WEB</strong><small>CORE<br />DISCIPLINES</small></div>
            </div>
          </div>
        </section>

        <section className="background-section" id="experience">
          <div className="section-heading">
            <span className="eyebrow">03 / BACKGROUND</span>
            <h2>WORK EXPERIENCE &<br />EDUCATION.</h2>
          </div>
          <div className="background-grid">
            <div className="background-column">
              <div className="column-label"><Briefcase size={15} /><span>WORK EXPERIENCE</span></div>
              <div className="timeline-list">
                {workExperience.map((item) => (
                  <article className="timeline-card" key={item.role}>
                    <span className="timeline-period">{item.period}</span>
                    <h3>{item.role}</h3>
                    <small className="timeline-org">{item.organization}</small>
                    <p>{item.summary}</p>
                    <div className="timeline-tags">
                      {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="background-column">
              <div className="column-label"><GraduationCap size={16} /><span>EDUCATION</span></div>
              <div className="timeline-list">
                {educationList.map((item) => (
                  <article className="timeline-card" key={item.degree}>
                    <span className="timeline-period">{item.period}</span>
                    <h3>{item.degree}</h3>
                    <small className="timeline-org">{item.institution}</small>
                    <p>{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="work-heading"><span className="eyebrow">04 / SELECTED WORK</span><h2>BUILT WITH<br />PURPOSE.</h2></div>
          <div className="project-list">
            {projects.map((project) => (
              <motion.article className="project-row" key={project.number} whileHover={{ x: 7 }}>
                <span>{project.number}</span>
                <div><small>{project.type}</small><h3>{project.title}</h3><p>{project.description}</p></div>
                <button
                  type="button"
                  className="project-arrow-btn"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View ${project.title} details`}
                >
                  <ArrowUpRight />
                </button>
              </motion.article>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {activeProject && (
            <motion.div
              className="project-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="project-modal-header">
                  <div>
                    <span className="eyebrow">{activeProject.number} / PROJECT DETAILS</span>
                    <h3 id="project-modal-title">{activeProject.details?.heading || activeProject.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="project-modal-close"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                  >
                    <X size={18} />
                  </button>
                </div>

                {activeProject.details ? (
                  <>
                    <div className="project-modal-tech">
                      <strong>Technologies:</strong> {activeProject.details.technologies}
                    </div>
                    {activeProject.details.summary && (
                      <p className="project-modal-desc">{activeProject.details.summary}</p>
                    )}
                    {activeProject.details.highlights && (
                      <ul className="project-modal-list">
                        {activeProject.details.highlights.map((item, idx) =>
                          typeof item === "string" ? (
                            <li key={idx}>{item}</li>
                          ) : (
                            <li key={item.label}>
                              <strong>{item.label}:</strong> {item.text}
                            </li>
                          )
                        )}
                      </ul>
                    )}
                    {activeProject.details.url && (
                      <div className="project-modal-footer">
                        <a
                          className="project-modal-link"
                          href={activeProject.details.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          VISIT LIVE SITE · {activeProject.details.urlLabel || activeProject.details.url}
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="project-modal-tech">
                      <strong>Focus:</strong> {activeProject.type}
                    </div>
                    <p className="project-modal-desc">{activeProject.description}</p>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="contact-section" id="contact">
          <div><span className="script">Let's connect</span><h2>BUILD SOMETHING<br />RELIABLE.</h2><a className="email-link" href={gmailComposeUrl} target="_blank" rel="noreferrer">{email} <ArrowUpRight size={17} /></a><small className="copy-status">CLICK TO OPEN IN GMAIL</small></div>
          <div className="contact-right"><p>Have a data platform challenge, migration, or website project? Let's talk about what your team needs.</p><a className="availability-button" href={gmailComposeUrl} target="_blank" rel="noreferrer"><span /> AVAILABLE FOR DATA & WEB PROJECTS <ArrowUpRight size={14} /></a><div className="social-links"><a href="https://github.com/sukiragav" target="_blank" rel="noreferrer"><Github size={17} /> GITHUB</a><a href="https://www.linkedin.com/in/sukiragav/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LINKEDIN</a><a href={gmailComposeUrl} target="_blank" rel="noreferrer"><Mail size={17} /> EMAIL</a></div></div>
        </footer>
        <div className="page-bottom"><span>DATA ENGINEERING · WEB DEVELOPMENT · ANALYTICS</span><span>© 2027 ALL RIGHTS RESERVED</span></div>
      </div>
    </main>
  );
}