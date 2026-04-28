// ============================================================
// IMPORTS
// ============================================================
import { useEffect, useRef, useState } from "react";


// ============================================================
// TRANSLATIONS
// ============================================================
const translations = {
  en: {
    hero1: "Hello, I'm Laura.",
    hero2: "I'm a web developer.",
    menuHome: "Home",
    menuProjects: "Projects",
    menuAbout: "About",
    menuExperience: "Experience",
    menuContact: "Contact",
    projectsTitle: "Projects",
    projectsIntro:
      "A selection of visual and interactive work focused on detail, usability and frontend craftsmanship.",
    projectTagUi: "UI Concept",
    projectTagWeb: "Web App",
    projectTagBrand: "Creative Build",
    project1: "Project 1",
    project2: "Project 2",
    project3: "Project 3",
    description1:
      "A visual interface concept focused on product presentation, mood and polished micro-interactions.",
    description2:
      "A modern responsive web experience designed to feel clean, fast and carefully crafted.",
    description3:
      "A creative digital piece built with attention to atmosphere, layout and interaction detail.",
    aboutTitle: "About",
    about1:
      "I'm Laura, a web developer focused on creating clean, modern and interactive web experiences.",
    about2:
      "I enjoy building user interfaces and constantly learning new technologies to improve my development skills.",
    about3:
      "I care about thoughtful design, fluid interactions and frontend work that feels as good as it looks.",
    skillsTitle: "Skills",
    studiesTitle: "Studies",
    experienceTitle: "Experience",
    study1Title: "Web Application Development",
    study1Meta: "Linkia FP | 2024 - Present",
    study1Point1:
      "Training focused on modern web development and application architecture.",
    study1Point2:
      "Learning frontend, backend and database fundamentals through practical projects.",
    study2Title: "3D Animation, Games and Interactive Environments",
    study2Meta: "IES Ramon Muntaner | 2020 - 2022",
    study2Point1:
      "Creative and technical training in digital production and interactive media.",
    study2Point2:
      "Experience with visual design, multimedia tools and interactive workflows.",
    job1Title: "Frontend Developer",
    job1Meta: "Open to new opportunities",
    job1Point1:
      "Building personal projects focused on frontend quality, interaction design and responsive development.",
    job1Point2:
      "Continuously improving through experimentation, self-learning and hands-on implementation.",
    contactTitle: "Contact",
    contactSub: "Let's work together",
    submitBtn: "SUBMIT",
    messageSent: "Message sent",
    messageSub: "Your message has been sent successfully.",
  },

  es: {
    hero1: "Hola, soy Laura.",
    hero2: "Desarrolladora web.",
    menuHome: "Inicio",
    menuProjects: "Proyectos",
    menuAbout: "Sobre mí",
    menuExperience: "Experiencia",
    menuContact: "Contacto",
    projectsTitle: "Proyectos",
    projectsIntro:
      "Una selección de trabajos visuales e interactivos centrados en el detalle, la usabilidad y el frontend bien cuidado.",
    projectTagUi: "Concepto UI",
    projectTagWeb: "Web App",
    projectTagBrand: "Creative Build",
    project1: "Proyecto 1",
    project2: "Proyecto 2",
    project3: "Proyecto 3",
    description1:
      "Un concepto visual de interfaz centrado en la presentación del producto, la atmósfera y las microinteracciones.",
    description2:
      "Una experiencia web moderna y responsive pensada para sentirse limpia, rápida y bien construida.",
    description3:
      "Una pieza digital creativa trabajada con atención en la atmósfera, la composición y el detalle interactivo.",
    aboutTitle: "Sobre mí",
    about1:
      "Soy Laura, desarrolladora web enfocada en crear experiencias web limpias, modernas e interactivas.",
    about2:
      "Disfruto construyendo interfaces y aprendiendo nuevas tecnologías para seguir mejorando como desarrolladora.",
    about3:
      "Me interesa el diseño cuidado, las interacciones fluidas y un frontend que se sienta tan bien como se ve.",
    skillsTitle: "Skills",
    studiesTitle: "Estudios",
    experienceTitle: "Experiencia",
    study1Title: "Desarrollo de Aplicaciones Web",
    study1Meta: "Linkia FP | 2024 - Actualidad",
    study1Point1:
      "Formación centrada en desarrollo web moderno y arquitectura de aplicaciones.",
    study1Point2:
      "Aprendizaje de frontend, backend y bases de datos mediante proyectos prácticos.",
    study2Title: "Animación 3D, Juegos y Entornos Interactivos",
    study2Meta: "IES Ramon Muntaner | 2020 - 2022",
    study2Point1:
      "Formación creativa y técnica en producción digital y medios interactivos.",
    study2Point2:
      "Experiencia con diseño visual, herramientas multimedia y flujos de trabajo interactivos.",
    job1Title: "Frontend Developer",
    job1Meta: "Abierta a nuevas oportunidades",
    job1Point1:
      "Desarrollando proyectos personales centrados en la calidad del frontend, el diseño de interacción y el responsive.",
    job1Point2:
      "Mejorando constantemente a través de la práctica, la experimentación y el aprendizaje continuo.",
    contactTitle: "Contacto",
    contactSub: "Trabajemos juntos",
    submitBtn: "ENVIAR",
    messageSent: "Mensaje enviado",
    messageSub: "Tu mensaje se ha enviado correctamente.",
  },

  ca: {
    hero1: "Hola, sóc Laura.",
    hero2: "Desenvolupadora web.",
    menuHome: "Inici",
    menuProjects: "Projectes",
    menuAbout: "Sobre mi",
    menuExperience: "Experiència",
    menuContact: "Contacte",
    projectsTitle: "Projectes",
    projectsIntro:
      "Una selecció de treballs visuals i interactius centrats en el detall, la usabilitat i un frontend ben treballat.",
    projectTagUi: "Concepte UI",
    projectTagWeb: "Web App",
    projectTagBrand: "Creative Build",
    project1: "Projecte 1",
    project2: "Projecte 2",
    project3: "Projecte 3",
    description1:
      "Un concepte visual d'interfície centrat en la presentació del producte, l'atmosfera i les microinteraccions.",
    description2:
      "Una experiència web moderna i responsive pensada per sentir-se neta, ràpida i ben construïda.",
    description3:
      "Una peça digital creativa treballada amb atenció a l'atmosfera, la composició i el detall interactiu.",
    aboutTitle: "Sobre mi",
    about1:
      "Sóc Laura, desenvolupadora web enfocada a crear experiències web netes, modernes i interactives.",
    about2:
      "M'agrada construir interfícies i aprendre noves tecnologies per continuar millorant com a desenvolupadora.",
    about3:
      "M'interessa el disseny cuidat, les interaccions fluides i un frontend que es senti tan bé com es veu.",
    skillsTitle: "Skills",
    studiesTitle: "Estudis",
    experienceTitle: "Experiència",
    study1Title: "Desenvolupament d'Aplicacions Web",
    study1Meta: "Linkia FP | 2024 - Actualitat",
    study1Point1:
      "Formació centrada en desenvolupament web modern i arquitectura d'aplicacions.",
    study1Point2:
      "Aprenentatge de frontend, backend i bases de dades mitjançant projectes pràctics.",
    study2Title: "Animació 3D, Jocs i Entorns Interactius",
    study2Meta: "IES Ramon Muntaner | 2020 - 2022",
    study2Point1:
      "Formació creativa i tècnica en producció digital i mitjans interactius.",
    study2Point2:
      "Experiència amb disseny visual, eines multimèdia i fluxos de treball interactius.",
    job1Title: "Frontend Developer",
    job1Meta: "Oberta a noves oportunitats",
    job1Point1:
      "Desenvolupant projectes personals centrats en la qualitat del frontend, el disseny d'interacció i el responsive.",
    job1Point2:
      "Millorant constantment a través de la pràctica, l'experimentació i l'aprenentatge continu.",
    contactTitle: "Contacte",
    contactSub: "Treballem junts",
    submitBtn: "ENVIAR",
    messageSent: "Missatge enviat",
    messageSub: "El teu missatge s'ha enviat correctament.",
  },
};


// ============================================================
// STATIC DATA
// ============================================================
const projects = [
  {
    image: "/img/apple-airpods-orange-aesthetic-nzmwamv1inzydy75.webp",
    tagKey: "projectTagUi",
    titleKey: "project1",
    descKey: "description1",
    extraClass: "project-left",
  },
  {
    image: "/img/MacBook_Air_M410.jpg",
    tagKey: "projectTagWeb",
    titleKey: "project2",
    descKey: "description2",
    extraClass: "project-center",
  },
  {
    image: "/img/il_1140xN.7090138305_b1dc.jpg",
    tagKey: "projectTagBrand",
    titleKey: "project3",
    descKey: "description3",
    extraClass: "project-right",
  },
];

const studies = [
  {
    titleKey: "study1Title",
    metaKey: "study1Meta",
    points: ["study1Point1", "study1Point2"],
  },
  {
    titleKey: "study2Title",
    metaKey: "study2Meta",
    points: ["study2Point1", "study2Point2"],
  },
];

const experience = [
  {
    titleKey: "job1Title",
    metaKey: "job1Meta",
    points: ["job1Point1", "job1Point2"],
  },
];

const skillCards = [
  { label: "HTML", image: "/img/html.png" },
  { label: "CSS", image: "/img/css.png" },
  { label: "JavaScript", image: "/img/js.png", className: "skill-js" },
  { label: "React", image: "/img/react.png" },
];


// ============================================================
// HELPERS
// ============================================================

/** Renders a line of text highlighting "Laura" or "web developer" variants. */
const renderLineWithHighlight = (text, fullText) => {
  if (!text) return "";

  if (fullText.includes("Laura")) {
    const index = fullText.indexOf("Laura");
    if (text.length <= index) return text;
    const before = text.slice(0, index);
    const highlighted = text.slice(index);
    return (
      <>
        {before}
        <span className="highlight">{highlighted}</span>
      </>
    );
  }

  const webLabels = ["web developer", "desarrolladora web", "desenvolupadora web"];
  const match = webLabels.find((label) =>
    fullText.toLowerCase().includes(label.toLowerCase())
  );

  if (match) {
    const index = fullText.toLowerCase().indexOf(match.toLowerCase());
    if (text.length <= index) return text;
    const before = text.slice(0, index);
    const highlighted = text.slice(index);
    return (
      <>
        {before}
        <span className="highlight">{highlighted}</span>
      </>
    );
  }

  return text;
};


// ============================================================
// APP COMPONENT
// ============================================================
function App() {

  // --- State ---
  const [language, setLanguage] = useState(() => localStorage.getItem("lang") || "en");
  const [lightMode, setLightMode] = useState(() => localStorage.getItem("theme") === "light");
  const [activeSection, setActiveSection] = useState("home");
  const [openLang, setOpenLang] = useState(false);
  const [mobileActiveCards, setMobileActiveCards] = useState([]);
  const [messageSent, setMessageSent] = useState(false);
  const [typedLine1, setTypedLine1] = useState("");
  const [typedLine2, setTypedLine2] = useState("");
  const [emailCopied, setEmailCopied] = useState(false);

  // --- Refs ---
  const pageContentRef = useRef(null);
  const menuRef = useRef(null);
  const contactIconsRef = useRef(null);

  // --- Derived ---
  const t = translations[language];


  // ── Effects ──────────────────────────────────────────────

  // Sync language with <html> and localStorage
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("lang", language);
  }, [language]);

  // Sync theme class with <body> and localStorage
  useEffect(() => {
    document.body.classList.toggle("light", lightMode);
    localStorage.setItem("theme", lightMode ? "light" : "dark");
  }, [lightMode]);

  // Typing animation for hero lines
  useEffect(() => {
    let cancelled = false;
    const timeoutIds = [];

    const line1 = t.hero1;
    const line2 = t.hero2;

    const resetId = setTimeout(() => {
      setTypedLine1("");
      setTypedLine2("");
    }, 0);
    timeoutIds.push(resetId);

    const typeChar = (line, index, setter, onDone) => {
      if (cancelled) return;
      if (index < line.length) {
        const char = line[index];
        setter((prev) => prev + char);
        const delay = (char === "." || char === ",") ? 220 : Math.random() * 70 + 35;
        const id = setTimeout(() => typeChar(line, index + 1, setter, onDone), delay);
        timeoutIds.push(id);
      } else {
        onDone?.();
      }
    };

    const startSecondLine = () => {
      const id = setTimeout(() => typeChar(line2, 0, setTypedLine2, null), 260);
      timeoutIds.push(id);
    };

    const startId = setTimeout(
      () => typeChar(line1, 0, setTypedLine1, startSecondLine),
      50
    );
    timeoutIds.push(startId);

    return () => {
      cancelled = true;
      timeoutIds.forEach(clearTimeout);
    };
  }, [t.hero1, t.hero2]);

  // Scroll: active section + sticky menu + sticky contact icons only
  useEffect(() => {
    const sections = [...document.querySelectorAll("section")];
    const heroSection = document.getElementById("home");

    const onScroll = () => {
      let current = "home";
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) current = section.id;
      });
      setActiveSection(current);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const scrolled = !entry.isIntersecting;
        menuRef.current?.classList.toggle("sticky", scrolled);
        contactIconsRef.current?.classList.toggle("sticky", scrolled);
      },
      { threshold: 0 }
    );

    if (heroSection) observer.observe(heroSection);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Reveal-on-scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".language-selector")) setOpenLang(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);


  // ── Handlers ─────────────────────────────────────────────

  const toggleProjectCard = (index) => {
    if (window.innerWidth > 600) return;
    setMobileActiveCards((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleProjectMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        form.reset();
        setMessageSent(true);
        pageContentRef.current?.classList.add("blur");
      } else {
        alert("Something went wrong");
      }
    } catch {
      alert("Something went wrong");
    }
  };

  const closeModal = () => {
    setMessageSent(false);
    pageContentRef.current?.classList.remove("blur");
  };


  // ── Render ───────────────────────────────────────────────

  return (
    <>
      <div className="page-content" ref={pageContentRef}>

        {/* ── Theme toggle — always fixed, never moves ── */}
        <button
          id="themeToggle"
          aria-label="Cambiar tema"
          onClick={() => setLightMode((prev) => !prev)}
        >
          <span className="toggle-circle">{lightMode ? "☀︎" : "☾"}</span>
        </button>

        {/* ── Language selector — always fixed, never moves ── */}
        <div className={`language-selector ${openLang ? "open" : ""}`}>
          <button
            className="lang-btn"
            aria-label="Cambiar idioma"
            onClick={() => setOpenLang((prev) => !prev)}
          >
            <span className="lang-current">{language.toUpperCase()}</span>
            <span className="lang-arrow">▾</span>
          </button>

          <div className="lang-dropdown">
            {["es", "en", "ca"].map((lang) => (
              <button
                key={lang}
                data-lang={lang}
                style={{ display: lang === language ? "none" : "block" }}
                onClick={() => { setLanguage(lang); setOpenLang(false); }}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* ── Contact icons — sticky into nav bar on scroll ── */}
        <div className="contact-icons" ref={contactIconsRef}>
          <a href="#contact" className="contact-btn contact-message" aria-label="Contacto">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M5.821 4.91c3.899 -2.765 9.468 -2.539 13.073 .535c3.667 3.129 4.168 8.238 1.152 11.898c-2.841 3.447 -7.965 4.583 -12.231 2.805l-.233 -.101l-4.374 .931l-.04 .006l-.035 .007h-.018l-.022 .005h-.038l-.033 .004l-.021 -.001l-.023 .001l-.033 -.003h-.035l-.022 -.004l-.022 -.002l-.035 -.007l-.034 -.005l-.016 -.004l-.024 -.005l-.049 -.016l-.024 -.005l-.011 -.005l-.022 -.007l-.045 -.02l-.03 -.012l-.011 -.006l-.014 -.006l-.031 -.018l-.045 -.024l-.016 -.011l-.037 -.026l-.04 -.027l-.002 -.004l-.013 -.009l-.043 -.04l-.025 -.02l-.006 -.007l-.056 -.062l-.013 -.014l-.011 -.014l-.039 -.056l-.014 -.019l-.005 -.01l-.042 -.073l-.007 -.012l-.004 -.008l-.007 -.012l-.014 -.038l-.02 -.042l-.004 -.016l-.004 -.01l-.017 -.061l-.007 -.018l-.002 -.015l-.005 -.019l-.005 -.033l-.008 -.042l-.002 -.031l-.003 -.01v-.016l-.004 -.054l.001 -.036l.001 -.023l.002 -.053l.004 -.025v-.019l.008 -.035l.005 -.034l.005 -.02l.004 -.02l.018 -.06l.003 -.013l1.15 -3.45l-.022 -.037c-2.21 -3.747 -1.209 -8.391 2.413 -11.119z" />
            </svg>
          </a>

          <a href="https://github.com/laubuscato" target="_blank" rel="noopener noreferrer" className="contact-btn" aria-label="GitHub">
            <svg viewBox="0 0 24 24">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.85 10.95.57.1.78-.25.78-.55v-1.9c-3.19.69-3.86-1.53-3.86-1.53-.52-1.32-1.28-1.67-1.28-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.07 0 0 .96-.31 3.15 1.18A10.9 10.9 0 0112 6.8c.97.01 1.94.13 2.85.38 2.18-1.49 3.14-1.18 3.14-1.18.63 1.6.24 2.78.12 3.07.74.81 1.18 1.84 1.18 3.1 0 4.43-2.68 5.4-5.24 5.69.41.36.77 1.08.77 2.18v3.23c0 .3.21.66.79.55A11.51 11.51 0 0023.5 12c0-6.35-5.15-11.5-11.5-11.5z" />
            </svg>
          </a>

          <a href="https://linkedin.com/in/laurabuscato" target="_blank" rel="noopener noreferrer" className="contact-btn" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24">
              <path d="M4.98 3.5C4.98 4.88 3.86 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5zM.23 8h4.52v14H.23V8zm7.98 0h4.33v1.92h.06c.6-1.14 2.06-2.33 4.24-2.33 4.53 0 5.37 2.98 5.37 6.85V22h-4.51v-6.86c0-1.64-.03-3.75-2.29-3.75-2.3 0-2.65 1.8-2.65 3.64V22H8.21V8z" />
            </svg>
          </a>
        </div>

        {/* ── Section: Hero ── */}
        <section id="home" className="hero">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-line">
                {renderLineWithHighlight(typedLine1, t.hero1)}
                {!typedLine2 && <span className="cursor">|</span>}
              </span>
              <span className="hero-line">
                {renderLineWithHighlight(typedLine2, t.hero2)}
                {typedLine2 && <span className="cursor">|</span>}
              </span>
            </h1>
          </div>

          <nav className="floating-menu" ref={menuRef}>
            {["home", "projects", "about", "experience", "contact"].map((id) => (
              <a
                key={id}
                href={"#" + id}
                className={activeSection === id ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  if (id === "home") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    return;
                  }
                  const el = document.getElementById(id);
                  if (!el) return;
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {t["menu" + id.charAt(0).toUpperCase() + id.slice(1)]}
              </a>
            ))}
          </nav>
        </section>

        {/* ── Section: Projects ── */}
        <section id="projects" className="projects reveal">
          <h2>{t.projectsTitle}</h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                key={project.titleKey}
                className={`project-card ${project.extraClass} ${mobileActiveCards.includes(index) ? "active" : ""}`}
                onMouseMove={handleProjectMouseMove}
                onClick={() => toggleProjectCard(index)}
              >
                <img
                  src={project.image}
                  className="project-image"
                  loading="lazy"
                  alt={t[project.titleKey]}
                />
                <div className="project-content">
                  <span className="project-tag">{t[project.tagKey]}</span>
                  <h3>{t[project.titleKey]}</h3>
                  <p>{t[project.descKey]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Section: About ── */}
        <section id="about" className="about reveal">
          <div className="about-grid">
            <div className="about-text">
              <h2>{t.aboutTitle}</h2>
              <div className="about-photo">
                <div className="about-photo-frame">
                  <img src="/img/Foto-cv.png" alt="Laura Buscato" loading="lazy" />
                </div>
              </div>
              <p>{t.about1}</p>
              <p>{t.about2}</p>
              <p>{t.about3}</p>
            </div>

            <div className="about-skills">
              <h2>{t.skillsTitle}</h2>
              <div className="skills-grid">
                {skillCards.map((skill) => (
                  <div className="skill-card" key={skill.label}>
                    <img
                      src={skill.image}
                      alt={skill.label}
                      className={skill.className || ""}
                    />
                    <span>{skill.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Section: Experience ── */}
        <section id="experience" className="experience reveal">
          <div className="experience-wrapper">

            <div className="experience-column">
              <h2>{t.studiesTitle}</h2>
              <div className="timeline-modern">
                {studies.map((item) => (
                  <article className="timeline-entry" key={item.titleKey}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-entry-content">
                      <h3>{t[item.titleKey]}</h3>
                      <p className="timeline-meta">{t[item.metaKey]}</p>
                      <ul className="timeline-points">
                        {item.points.map((point) => (
                          <li key={point}>{t[point]}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="experience-column">
              <h2>{t.experienceTitle}</h2>
              <div className="timeline-modern">
                {experience.map((item) => (
                  <article className="timeline-entry" key={item.titleKey}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-entry-content">
                      <h3>{t[item.titleKey]}</h3>
                      <p className="timeline-meta">{t[item.metaKey]}</p>
                      <ul className="timeline-points">
                        {item.points.map((point) => (
                          <li key={point}>{t[point]}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ── Section: Contact ── */}
        <section id="contact" className="contact reveal">
          <h2>{t.contactTitle}</h2>
          <p className="contact-subtitle">{t.contactSub}</p>

          <form
            className="contact-form"
            action="https://formspree.io/f/xzdjbrlg"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input type="text"   name="name"     placeholder="Name"    autoComplete="name"  required />
            <input type="email"  name="email"    placeholder="Email"   autoComplete="email" required />
            <input type="hidden" name="_subject" value="Nuevo mensaje desde tu portfolio" />
            <textarea            name="message"  placeholder="Message"                      required></textarea>
            <div className="contact-form-bottom">
            <p
              className="contact-email-visible"
              style={{ position: "relative" }}
              onClick={() => {
                navigator.clipboard.writeText("laubuscato@gmail.com");
                setEmailCopied(true);
                setTimeout(() => setEmailCopied(false), 2000);
              }}
            >
              laubuscato@gmail.com
              {emailCopied && <span className="email-copied-toast">✓ Copiado</span>}
            </p>
            <button type="submit">{t.submitBtn}</button>
          </div>
          </form>
        </section>

        {/* ── Footer ── */}
        <footer className="footer">
          <button
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
          >
            <span className="arrow">⌃</span>
            <span className="arrow">⌃</span>
          </button>
          <p>LAURA BUSCATO ©2026</p>
        </footer>

      </div>

      {/* ── Modal: form success ── */}
      <div
        className={`form-success ${messageSent ? "active" : ""}`}
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="form-success-box">
          <div className="success-icon">✓</div>
          <h3>{t.messageSent}</h3>
          <p>{t.messageSub}</p>
          <button type="button" className="success-close" onClick={closeModal}>
            OK
          </button>
        </div>
      </div>
    </>
  );
}

export default App;