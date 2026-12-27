import React, { useState, useEffect, useRef } from "react";
import { useGetUserDataQuery } from "../../Redux/UserApi";
import { Link } from "react-router-dom";
import "./home.css";
import HomeSkeleton from "../../components/HomeSkeleton";
import { cld, cldPortrait } from "../../utils/cloudinary";
import { useReveal, useAmbient, useCounters } from "../../utils/useLuxuryMotion";

const CACHE_KEY = "portfolio-userdata-v1";
const readCache = () => {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch { return null; }
};

const SKILL_CONFIG = {
  html: "bi-filetype-html", css: "bi-filetype-css", javascript: "bi-filetype-js",
  typescript: "bi-filetype-tsx", react: "bi-cpu-fill", node: "bi-hexagon-fill",
  express: "bi-hdd-network-fill", mongo: "bi-database-fill", redux: "bi-reception-4",
  bootstrap: "bi-bootstrap-fill", tailwind: "bi-wind", sass: "bi-palette-fill",
  firebase: "bi-fire", git: "bi-git", github: "bi-github", material: "bi-grid-fill",
};
const getSkillIcon = (skillName) => {
  const name = skillName.toLowerCase();
  const key = Object.keys(SKILL_CONFIG).find((k) => name.includes(k));
  return <i className={`bi ${key ? SKILL_CONFIG[key] : "bi-code-square"}`}></i>;
};

const socialIcon = (platform) => {
  const p = platform.toLowerCase();
  if (p === "x") return "bi-twitter-x";
  return `bi-${p}`;
};

const Home = () => {
  const { data: freshUser, isLoading, isError } = useGetUserDataQuery();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeNav, setActiveNav] = useState("home");
  const [cachedUser] = useState(readCache);
  const user = freshUser || cachedUser;
  useEffect(() => {
    if (freshUser) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(freshUser)); } catch {}
    }
  }, [freshUser]);

  const pageRef = useRef(null);
  useReveal(pageRef, [user?.projects?.length, user?.professionalSkills?.length]);
  useAmbient(pageRef);
  useCounters(pageRef, [user?.projects?.length, user?.professionalSkills?.length]);

  if (isLoading && !user) return <HomeSkeleton />;

  if ((isError && !user) || !user) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center lux-page p-4">
        <div className="text-center p-5 rounded-4" style={{ border: "1px solid var(--line)", background: "#081226" }}>
          <i className="bi bi-exclamation-triangle display-1 text-danger"></i>
          <h3 className="mt-3">Oops! Connection Lost</h3>
          <p className="text-secondary">We couldn't fetch your brilliant work.</p>
        </div>
      </div>
    );
  }

  const projects = user.projects || [];
  const skills = user.professionalSkills || [];
  const techCount = new Set(projects.flatMap((p) => p.technologies || [])).size;

  const bottomNav = [
    { id: "home", label: "Home", icon: "bi-house-fill", href: "#personal-info" },
    { id: "work", label: "Work", icon: "bi-grid-fill", href: "#projects" },
    { id: "about", label: "About", icon: "bi-person-fill", href: "#about" },
    { id: "services", label: "Services", icon: "bi-file-earmark-text-fill", href: "#skills" },
    { id: "contact", label: "Contact", icon: "bi-envelope-fill", href: "#contact" },
  ];

  return (
    <div className="lux-page" ref={pageRef}>
      {/* ===== HERO — split copy / portrait, as mockup ===== */}
      <section id="personal-info" className="hero-section">
        <div className="hero-orb orb-a" data-orb aria-hidden="true" />
        <div className="hero-orb orb-b" data-orb aria-hidden="true" />
        <div className="mock-container">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <h1 className="hero-title">
                Building
                <span className="hero-title-accent">Digital</span>
                Experiences
              </h1>
              <p className="hero-bio">
                I craft premium web apps &amp; interfaces with precision,
                performance and purpose.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn-view-work">
                  View My Work <i className="bi bi-arrow-right"></i>
                </a>
                {user.cv && (
                  <a href={user.cv} target="_blank" rel="noreferrer" className="btn-download-cv">
                    Download CV <i className="bi bi-download"></i>
                  </a>
                )}
              </div>
              <div className="hero-socials">
                {(user.socialLinks || []).map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noreferrer"
                     className="hero-social" aria-label={link.platform}>
                    <i className={`bi ${socialIcon(link.platform)}`}></i>
                  </a>
                ))}
                {user.email && (
                  <a href={`mailto:${user.email}`} className="hero-social" aria-label="Email">
                    <i className="bi bi-envelope-fill"></i>
                  </a>
                )}
              </div>
            </div>

            <div className="hero-portrait-wrap" data-reveal data-delay="150">
              <div className="portrait-card">
                <span className="available-pill"><span className="available-dot" />Available for work</span>
                {user.avatar ? (
                  <img src={cldPortrait(user.avatar, 800)} fetchPriority="high" decoding="async"
                       alt={user.name} className="portrait-img" />
                ) : (
                  <div className="portrait-placeholder"><i className="bi bi-person-fill"></i></div>
                )}
                <div className="portrait-name-card">
                  <div className="portrait-name">{(user.name || "Housam Hegazy").toUpperCase()}</div>
                  <div className="portrait-role">Full-Stack Developer<br />&amp; Nutritionist</div>
                  <div className="portrait-loc"><i className="bi bi-geo-alt-fill"></i>Based in Riyadh, SA</div>
                </div>
                <a href="#projects" className="portrait-arrow" aria-label="View projects">
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
              <div className="experience-card">
                <span className="experience-icon"><i className="bi bi-code-slash"></i></span>
                <span>
                  <strong>Full-Stack Developer</strong>
                  <small>Building digital products</small>
                </span>
              </div>
            </div>
          </div>

          <div className="scroll-hint">SCROLL <i className="bi bi-chevron-down"></i></div>

          {/* ===== STATS BAR ===== */}
          <div className="stats-bar" data-reveal>
            <div className="stat-cell">
              <div className="stat-num"><span data-count={projects.length}>0</span>+</div>
              <div className="stat-lbl">Projects Delivered</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num"><span data-count={skills.length}>0</span></div>
              <div className="stat-lbl">Skills &amp; Tools</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num"><span data-count={techCount}>0</span>+</div>
              <div className="stat-lbl">Technologies Used</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SELECTED WORK ===== */}
      <section id="projects" className="mock-section">
        <div className="mock-container">
          <div className="work-header" data-reveal>
            <div>
              <div className="mock-eyebrow">— SELECTED WORK</div>
              <h2 className="mock-title">Featured Projects</h2>
            </div>
            <a className="view-all" href="https://github.com/housamhegazy" target="_blank" rel="noreferrer">
              View All <i className="bi bi-arrow-right"></i>
            </a>
          </div>

          <div className="project-stack">
            {projects.map((project, idx) => (
              <article key={project._id || idx} className="project-card"
                       data-reveal data-delay={(idx % 2) * 90}
                       onClick={() => setSelectedProject(project)}
                       data-bs-toggle="modal" data-bs-target="#projectModal"
                       role="button" aria-label={project.title}>
                <div className="project-media">
                  <img src={cld(project.image?.url, 1000)} alt={project.title}
                       loading={idx === 0 ? "eager" : "lazy"} decoding="async" />
                  <span className="project-cat-pill">{project.category || "Web Development"}</span>
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer"
                       className="project-arrow" aria-label={`${project.title} Live Demo`}
                       onClick={(e) => e.stopPropagation()}>
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
                  )}
                </div>
                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  {project.description && <p className="project-desc">{project.description}</p>}
                  <div className="project-techs">
                    {(project.technologies || []).slice(0, 4).map((t, i) => (
                      <span key={i} className="project-tech">{t}</span>
                    ))}
                  </div>
                  <div className="project-links" onClick={(e) => e.stopPropagation()}>
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="project-metric">
                        <i className="bi bi-arrow-up-right"></i> Live Demo
                      </a>
                    )}
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noreferrer" className="project-metric">
                        <i className="bi bi-github"></i> GitHub Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES / SKILLS ===== */}
      <section id="skills" className="mock-section">
        <div className="mock-container">
          <div className="work-header" data-reveal>
            <div>
              <div className="mock-eyebrow">— SERVICES</div>
              <h2 className="mock-title">My Expertise</h2>
            </div>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => (
              <div className="skill-card-v2" key={index} data-reveal data-delay={(index % 4) * 70}>
                <div className="icon-box">{getSkillIcon(skill)}</div>
                <h6 className="skill-name">{skill}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="mock-section">
        <div className="mock-container">
          <div className="work-header" data-reveal>
            <div>
              <div className="mock-eyebrow">— ABOUT</div>
              <h2 className="mock-title">About Me</h2>
            </div>
          </div>
          <div className="about-card" data-reveal>
            <p className="about-bio">{user.bio || "Crafting digital excellence."}</p>
            <div className="about-chips">
              {user.email && <span className="chip"><i className="bi bi-envelope-at"></i>{user.email}</span>}
              {(user.university || user.college) && (
                <span className="chip"><i className="bi bi-mortarboard"></i>{user.university || user.college}</span>
              )}
              <span className="chip"><i className="bi bi-geo-alt"></i>Riyadh, Saudi Arabia</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="mock-section contact-section">
        <div className="mock-container">
          <div className="mock-eyebrow" data-reveal>— CONTACT</div>
          <h2 className="mock-title mb-4" data-reveal data-delay="80">
            Let's Create <span className="hero-title-accent d-inline">Something Great</span>
          </h2>
          <div className="hero-socials justify-content-center mb-4" data-reveal data-delay="140">
            {(user.socialLinks || []).map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noreferrer"
                 className="hero-social" aria-label={link.platform}>
                <i className={`bi ${socialIcon(link.platform)}`}></i>
              </a>
            ))}
          </div>
          <a href={`mailto:${user.email}`} className="btn-view-work d-inline-flex" data-reveal data-delay="200">
            Start a Conversation <i className="bi bi-arrow-right"></i>
          </a>
        </div>
      </section>

      <footer className="lux-footer">
        <p>© {new Date().getFullYear()} — Handcrafted by <span className="text-gradient fw-bold">{user.name}</span></p>
        <Link to="/signin" className="admin-link"><i className="bi bi-lock-fill me-1"></i>Secure Area</Link>
      </footer>

      {/* ===== BOTTOM NAV — floating pill, as mockup ===== */}
      <nav className="bottom-nav" aria-label="Main">
        {bottomNav.map((item) => (
          <a key={item.id} href={item.href}
             className={`bottom-nav-item ${activeNav === item.id ? "active" : ""}`}
             onClick={() => setActiveNav(item.id)}>
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      {/* ===== PROJECT MODAL ===== */}
      <div className="modal fade" id="projectModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered">
          <div className="modal-content project-modal-content border-0 overflow-hidden">
            <div className="modal-body p-0">
              <button type="button" className="btn-close-custom" data-bs-dismiss="modal">
                <i className="bi bi-x-lg"></i>
              </button>
              <div className="row g-0 align-items-center" style={{ background: "rgba(8,20,48,.92)" }}>
                <div className="col-lg-7 bg-black d-flex align-items-center justify-content-center p-0">
                  <div className="modal-img-container w-100">
                    <img src={cld(selectedProject?.image?.url, 1400)} loading="eager" decoding="async"
                         alt={selectedProject?.title} className="img-fluid modal-main-img" />
                  </div>
                </div>
                <div className="col-lg-5 p-4 p-md-5">
                  <h3 className="mock-title mb-3" style={{ fontSize: "1.9rem" }}>{selectedProject?.title}</h3>
                  <hr className="border-secondary opacity-25 mb-4" />
                  <div className="mb-4">
                    <label className="text-secondary small text-uppercase fw-bold mb-2 d-block">
                      <i className="bi bi-card-text me-2"></i>Project Overview
                    </label>
                    <p className="modal-description">{selectedProject?.description}</p>
                  </div>
                  <div className="mb-5">
                    <label className="text-secondary small text-uppercase fw-bold mb-2 d-block">
                      <i className="bi bi-stack me-2"></i>Tech Stack
                    </label>
                    <div className="d-flex flex-wrap gap-2">
                      {selectedProject?.technologies?.map((tech, i) => (
                        <span key={i} className="tech-tag-v2">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <a href={selectedProject?.githubLink} target="_blank" rel="noreferrer"
                         className="btn btn-outline-light w-100 py-2 fw-bold rounded-pill">
                        <i className="bi bi-github me-2"></i>GitHub
                      </a>
                    </div>
                    <div className="col-sm-6">
                      <a href={selectedProject?.liveLink} target="_blank" rel="noreferrer"
                         className="btn btn-gold w-100 py-2 fw-bold rounded-pill">
                        <i className="bi bi-eye-fill me-2"></i>Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
