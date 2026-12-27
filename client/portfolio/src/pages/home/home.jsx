import React, { useState, useEffect, useRef } from "react";
import { useGetUserDataQuery } from "../../Redux/UserApi";
import { Link } from "react-router-dom";
import "./home.css";
import HomeSkeleton from "../../components/HomeSkeleton";
import { cld } from "../../utils/cloudinary";
import { useReveal, useAmbient, useCounters, tiltHandlers } from "../../utils/useLuxuryMotion";

const CACHE_KEY = "portfolio-userdata-v1";
const readCache = () => {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch { return null; }
};

// 1. استخراج الأيقونات خارج المكون لمنع إعادة التعريف في كل Render
const SKILL_CONFIG = {
  html: { icon: "bi-filetype-html", color: "" },
  css: { icon: "bi-filetype-css", color: "" },
  js: { icon: "bi-patch-check-fill", color: "" },
  javascript: { icon: "bi-patch-check-fill", color: "" },
  react: { icon: "bi-cpu-fill", color: "" },
  node: { icon: "bi-hexagon-fill", color: "" },
  mongo: { icon: "bi-database-fill", color: "" },
  redux: { icon: "bi-reception-4", color: "" },
  bootstrap: { icon: "bi-bootstrap-fill", color: "" },
  git: { icon: "bi-git", color: "" },
};

const getSkillIcon = (skillName) => {
  const name = skillName.toLowerCase();
  const match = Object.keys(SKILL_CONFIG).find((key) => name.includes(key));
  const config = SKILL_CONFIG[match] || { icon: "bi-code-square", color: "" };
  return <i className={`bi ${config.icon} ${config.color}`}></i>;
};

const Home = () => {
  const { data: freshUser, isLoading, isError } = useGetUserDataQuery();
  const [selectedProject, setSelectedProject] = useState(null);
  // Stale-while-revalidate: render last cached userData instantly,
  // swap in fresh data when the (possibly cold-starting) API replies.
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

  // تحسين الأداء في معالجة روابط السوشيال ميديا
  const brandColors = {
    github: "#ffffff", linkedin: "#0077b5", facebook: "#1877f2",
    whatsapp: "#25d366", instagram: "#e4405f", twitter: "#1da1f2", x: "#ffffff"
  };

  if (isLoading && !user) {
    return <HomeSkeleton />;
  }

  if ((isError && !user) || !user) {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center lux-page p-4">
        <div className="text-center p-5 rounded-4" style={{border:"1px solid var(--line)",background:"#121114"}}>
          <i className="bi bi-exclamation-triangle display-1 text-danger"></i>
          <h3 className="mt-3">Oops! Connection Lost</h3>
          <p className="text-secondary">We couldn't fetch your brilliant work.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lux-page min-vh-100" ref={pageRef}>
      {/* --- HERO SECTION --- */}
      <section id="personal-info" className="hero-section d-flex align-items-center position-relative">
        <div className="hero-orb orb-a" data-orb aria-hidden="true" />
        <div className="hero-orb orb-b" data-orb aria-hidden="true" />
        <div className="container py-5">
          <div className="row align-items-center g-5">
            {/* Avatar Column */}
            <div className="col-lg-5 text-center order-1 order-lg-2" data-reveal data-delay="150">
              <div className="avatar-wrapper"><div className="avatar-ring" data-ring aria-hidden="true" />
                {user.avatar ? (
                  <img
                    src={cld(user.avatar, 500)} fetchPriority="high" decoding="async"
                    alt={user.name}
                    className="img-fluid profile-img"
                  />
                ) : (
                  <div className="avatar-placeholder rounded-circle mx-auto">
                    <i className="bi bi-person-fill display-1"></i>
                  </div>
                )}
                {user.age ? <div className="age-badge">{user.age} Years Old</div> : null}
              </div>
            </div>

            {/* Content Column */}
            <div className="col-lg-7 text-center text-lg-start order-2 order-lg-1" data-reveal>
              <span className="hero-eyebrow mb-3">Portfolio</span>
              <h1 className="hero-title mb-2">
                {user.name || "Housam Hegazy"}
              </h1>
              <p className="hero-role mb-4">Full-Stack Web Developer <span className="text-gradient">·</span> Nutritionist</p>
              
              <div className="info-chips d-flex flex-wrap justify-content-center justify-content-lg-start gap-2 mb-4">
                <span className="chip"><i className="bi bi-envelope-at me-2"></i>{user.email}</span>
                {(user.university || user.college) && <span className="chip"><i className="bi bi-mortarboard me-2"></i>{user.university || user.college}</span>}
              </div>

              <p className="hero-bio mb-4 mx-auto mx-lg-0">{user.bio || "Crafting digital excellence."}</p>

              <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                {user.cv && (
                  <a href={user.cv} target="_blank" rel="noreferrer" className="btn btn-gold px-5 py-3 rounded-pill fw-bold">
                    <i className="bi bi-file-earmark-pdf-fill me-2"></i>Download CV
                  </a>
                )}
                <a href="#projects" className="btn btn-outline-gold px-5 py-3 rounded-pill fw-bold">
                  <i className="bi bi-grid-fill me-2"></i>View Projects
                </a>
              </div>
              <div className="hero-stats mt-5 justify-content-center justify-content-lg-start">
                <div className="hero-stat"><div className="num"><span data-count={user.projects?.length || 0}>0</span>+</div><div className="lbl">Projects</div></div>
                <div className="hero-stat"><div className="num"><span data-count={user.professionalSkills?.length || 0}>0</span>+</div><div className="lbl">Skills</div></div>
                <div className="hero-stat"><div className="num"><span data-count={user.socialLinks?.length || 0}>0</span></div><div className="lbl">Channels</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-100 bg-dark-soft">
        <div className="container">
          <div className="section-header text-center mb-5">
            <div className="section-kicker mb-2">01 — Expertise</div><h2 className="section-title mb-3">My <span className="text-gradient">Expertise</span></h2>
            <div className="header-line mx-auto"></div><div className="header-diamond"></div>
          </div>
          
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
            {user.professionalSkills?.map((skill, index) => (
              <div className="col" key={index} data-reveal data-delay={(index % 5) * 80}>
                <div className="skill-card-v2 h-100">
                  <div className="icon-box mb-3">{getSkillIcon(skill)}</div>
                  <h6 className="skill-name">{skill}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS GALLERY --- */}
      <section id="projects" className="py-100">
        <div className="container">
          <div className="section-header text-center mb-5">
            <div className="section-kicker mb-2">02 — Selected Work</div><h2 className="section-title mb-3">Recent <span className="text-gradient">Projects</span></h2>
            <div className="header-line mx-auto"></div><div className="header-diamond"></div>
          </div>

          <div className="bento-grid">
            {user.projects?.map((project, idx) => (
              <article
                key={project._id || idx}
                className={`bento-item ${idx === 0 ? "bento-featured" : idx % 4 === 3 ? "bento-wide" : ""}`} data-reveal data-delay={(idx % 4) * 90} {...tiltHandlers()}
                
                onClick={() => setSelectedProject(project)}
                data-bs-toggle="modal"
                data-bs-target="#projectModal"
                role="button"
                aria-label={project.title}
              >
                <img
                  src={cld(project.image?.url, idx === 0 ? 900 : 700)}
                  alt={project.title}
                  className="bento-img"
                  loading="eager" fetchPriority={idx === 0 ? "high" : "auto"}
                  decoding="async"
                />
                <div className="bento-overlay">
                  <span className="bento-cat">{project.category || "Web Development"}</span>
                  <h5 className="bento-title">{project.title}</h5>
                  {idx === 0 && project.description && (
                    <p className="bento-desc">{project.description}</p>
                  )}
                  <div className="d-flex flex-wrap gap-1 mt-2">
                    {project.technologies?.slice(0, idx === 0 ? 5 : 3).map((t, i) => (
                      <span key={i} className="badge bento-tech">{t}</span>
                    ))}
                  </div>
                  <div className="bento-links" onClick={(e) => e.stopPropagation()}>
                    {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" className="bento-link" aria-label={`${project.title} GitHub`}><i className="bi bi-github"></i> GitHub</a>}
                    {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="bento-link bento-link-live" aria-label={`${project.title} Live Demo`}><i className="bi bi-eye-fill"></i> Live</a>}
                    <span className="bento-cta">Details <i className="bi bi-arrow-up-right"></i></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --- REFINED MODAL --- */}
      <div className="modal fade" id="projectModal" tabIndex="-1" aria-hidden="true">
  <div className="modal-dialog modal-xl modal-dialog-centered">
    <div className="modal-content project-modal-content border-0 overflow-hidden shadow-2xl">
      <div className="modal-body p-0">
        {/* زر الإغلاق المطور */}
        <button type="button" className="btn-close-custom" data-bs-dismiss="modal">
          <i className="bi bi-x-lg"></i>
        </button>

        {/* g-0 بتشيل المسافات بين الأعمدة عشان التصميم يلحم في بعضه */}
        <div className="row g-0 align-items-center" style={{background:"rgba(8,20,48,.92)"}}>
          
          {/* جزء الصورة: واخد 7 من 12 في الشاشات الكبيرة */}
          <div className="col-lg-7 bg-black d-flex align-items-center justify-content-center p-0">
            <div className="modal-img-container w-100">
              <img 
                src={cld(selectedProject?.image?.url, 1400)} loading="eager" decoding="async" 
                alt={selectedProject?.title} 
                className="img-fluid modal-main-img" 
              />
            </div>
          </div>

          {/* جزء البيانات: واخد 5 من 12 في الشاشات الكبيرة */}
          <div className="col-lg-5 p-4 p-md-5">
            <div className="project-details-content">
              <h3 className="font-serif-lux fw-bold mb-3 display-6 text-gradient">{selectedProject?.title}</h3>
              
              <hr className="border-secondary opacity-25 mb-4" />

              <div className="mb-4">
                <label className="text-secondary small text-uppercase fw-bold mb-2 d-block tracking-wider">
                  <i className="bi bi-card-text me-2"></i>Project Overview
                </label>
                <p className="modal-description text-light-gray">{selectedProject?.description}</p>
              </div>

              <div className="mb-5">
                <label className="text-secondary small text-uppercase fw-bold mb-2 d-block tracking-wider">
                  <i className="bi bi-stack me-2"></i>Tech Stack
                </label>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProject?.technologies?.map((tech, i) => (
                    <span key={i} className="tech-tag-v2">{tech}</span>
                  ))}
                </div>
              </div>

              {/* الأزرار في الأسفل */}
              <div className="row g-3">
                <div className="col-sm-6">
                  <a href={selectedProject?.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline-light w-100 py-2 fw-bold rounded-pill action-btn">
                    <i className="bi bi-github me-2"></i>GitHub
                  </a>
                </div>
                <div className="col-sm-6">
                  <a href={selectedProject?.liveLink} target="_blank" rel="noreferrer" className="btn btn-gold w-100 py-2 fw-bold rounded-pill action-btn">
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

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-100 bg-dark-soft text-center">
        <div className="container">
          <div className="section-kicker mb-2" data-reveal>03 — Contact</div><h2 className="section-title mb-4" data-reveal data-delay="80">Let's Create <span className="text-gradient">Something Great</span></h2>
          <div className="social-links-v2 d-flex justify-content-center flex-wrap gap-4 mb-5">
            {user.socialLinks?.map((link, index) => {
              const platform = link.platform.toLowerCase();
              const color = brandColors[Object.keys(brandColors).find(k => platform.includes(k))] || "#fff";
              return (
                <a key={index} href={link.url} target="_blank" rel="noreferrer" className="social-icon" style={{ '--brand-color': color }}>
                  <i className={`bi bi-${platform === 'x' ? 'twitter-x' : platform}`}></i>
                </a>
              );
            })}
          </div>
          <a href={`mailto:${user.email}`} className="btn btn-gold btn-lg px-5 py-3 rounded-pill fw-bold">
            <i className="bi bi-envelope-paper-fill me-2"></i>Start a Conversation
          </a>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-5 text-center lux-footer">
        <p className="small" style={{color:"var(--muted)"}}>© {new Date().getFullYear()} — Handcrafted by <span className="text-gradient fw-bold">{user.name}</span></p>
        <Link to="/signin" className="admin-link mt-2 d-inline-block text-decoration-none">
          <i className="bi bi-lock-fill me-1"></i>Secure Area
        </Link>
      </footer>

    </div>
  );
};

export default Home;