import React, { useState, useEffect, useRef } from 'react';
import {
  FaSun, FaMoon, FaUser, FaCode, FaBriefcase,
  FaProjectDiagram, FaGraduationCap, FaHeart,
  FaAddressCard, FaEye, FaDownload, FaTimes,
  FaMapMarkedAlt, FaRuler, FaHardHat,
  FaBaseballBall, FaLaptop, FaEnvelope, FaPhoneAlt,
  FaMapMarkerAlt, FaCalendarAlt, FaFlag, FaLanguage,
  FaLinkedin, FaGithub, FaTwitter, FaAward, FaCheckCircle,
  FaCalendarWeek, FaLocationArrow, FaBuilding, FaBars
} from 'react-icons/fa';
import { MdCable } from 'react-icons/md';

const PROFILE_IMG = '/profile.png';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const personalData = {
  name: 'Soumyadip Ruidas',
  role: 'Civil Assistant Surveyor',
  roleDesc: 'Total Station & Auto Level Expert',
  email: 'soumyaip8122003@gmail.com',
  phone: '+91 9593329787',
  address: 'Vill: ShyamSundarpur, Po: Daspur, Dist: West Medinipur, West Bengal – 721211',
  dob: '08 December 2003',
  nationality: 'Indian',
  maritalStatus: 'Single',
  languages: ['Bengali', 'English', 'Hindi'],
  objective:
    'Seeking a challenging and progressive career using my professional skills and creative thinking to gain future exposure, strengths and experiences.',
};

const skills = [
  { name: 'Total Station', level: 90, icon: <FaMapMarkedAlt />, desc: 'Precision surveying & data collection' },
  { name: 'Auto Level', level: 88, icon: <FaRuler />, desc: 'Height & elevation measurement' },
  { name: 'Land Surveying', level: 85, icon: <MdCable />, desc: 'Boundary & topographic surveys' },
  { name: 'Construction Layout', level: 82, icon: <FaHardHat />, desc: 'Site layout & staking' },
  { name: 'AutoCAD', level: 75, icon: <FaCode />, desc: '2D drafting & layout planning' },
  { name: 'GIS Mapping', level: 70, icon: <FaMapMarkedAlt />, desc: 'Spatial data analysis' },
];

const experience = [
  {
    title: 'Civil Assistant Surveyor',
    company: 'C&C Consulting Firm',
    location: 'Kolkata – 700029',
    period: 'May 2025 – Present',
    responsibilities: [
      'Conducting topographic surveys using Total Station',
      'Preparing survey reports and layout plans',
      'Assisting senior surveyors in construction projects',
      'Data processing and quality control of survey measurements',
    ],
  },
];

const projects = [
  {
    name: 'Tata Steel, Kalinga Nagar, Odisha',
    role: 'Survey Assistant',
    description:
      'Land surveying and layout marking for industrial plant expansion. Precision measurements using Total Station and Auto Level.',
    technologies: ['Total Station', 'AutoCAD', 'GPS'],
    year: '2025',
    emoji: '🏭',
  },
  {
    name: 'Highway Alignment Project',
    role: 'Junior Surveyor',
    description:
      'Road alignment surveys and leveling for proposed highway corridor. Contour maps and cross-section drawings.',
    technologies: ['Auto Level', 'GIS', 'AutoCAD'],
    year: '2024',
    emoji: '🛣️',
  },
  {
    name: 'Residential Layout Planning',
    role: 'Survey Assistant',
    description:
      'Boundary surveys and topographic mapping for residential development project.',
    technologies: ['Total Station', 'Drone Survey'],
    year: '2024',
    emoji: '🏘️',
  },
];

const education = [
  {
    degree: 'Higher Secondary (12th)',
    institution: 'Daspur Vivekananda High School',
    board: 'WBBSE',
    percentage: '58%',
    year: '2022',
    emoji: '🎓',
  },
  {
    degree: 'Secondary (10th)',
    institution: 'Daspur Vivekananda High School',
    board: 'WBBSE',
    percentage: '30%',
    year: '2020',
    emoji: '📚',
  },
];

const hobbies = [
  { label: 'Playing Cricket', icon: <FaBaseballBall /> },
  { label: 'Watching Cricket', icon: <FaBaseballBall /> },
  { label: 'Tech Enthusiast', icon: <FaLaptop /> },
  { label: 'Photography', icon: <FaLaptop /> },
];

/* ─── Animated skill bar ─── */
function SkillBar({ skill, animate }) {
  return (
    <div className="skill-card">
      <div className="skill-icon">{skill.icon}</div>
      <div className="skill-info">
        <div className="skill-top">
          <span className="skill-name">{skill.name}</span>
          <span className="skill-pct">{skill.level}%</span>
        </div>
        <p className="skill-desc">{skill.desc}</p>
        <div className="skill-bar-bg">
          <div
            className="skill-bar-fill"
            style={{ width: animate ? `${skill.level}%` : '0%' }}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Main App ─── */
const App = () => {
  const [dark, setDark] = useState(false);
  const [showCV, setShowCV] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [skillsVisible, setSkillsVisible] = useState(false);

  const refs = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    education: useRef(null),
    contact: useRef(null),
  };

  /* Dark mode init */
  useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    setDark(saved);
    document.documentElement.setAttribute('data-theme', saved ? 'dark' : 'light');
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('darkMode', next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
  };

  /* Active nav on scroll */
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 100;
      for (const [id, ref] of Object.entries(refs)) {
        if (ref.current && ref.current.offsetTop <= scrollY) {
          setActiveNav(id);
        }
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* Skills IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.2 }
    );
    if (refs.skills.current) observer.observe(refs.skills.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    refs[id]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ── Render ── */
  return (
    <div className="app">

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="nav-inner">
          <div className="logo" onClick={() => scrollTo('home')}>
            <div className="logo-avatar">
              <img src={PROFILE_IMG} alt="Soumyadip Ruidas" className="logo-avatar-img"
                onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
              <span className="logo-avatar-fallback">SR</span>
            </div>
            <span className="logo-name">Soumyadip Ruidas</span>
          </div>

          {/* Desktop links */}
          <ul className="nav-links">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className={activeNav === id ? 'active' : ''}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="btn-cv" onClick={() => setShowCV(true)}>
              <FaEye /> <span>View CV</span>
            </button>
            <button className="btn-theme" onClick={toggleDark} aria-label="Toggle theme">
              {dark ? <FaSun /> : <FaMoon />}
            </button>
            <button className="btn-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={activeNav === id ? 'active' : ''}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section ref={refs.home} className="section hero">
        <div className="container hero-layout">
          <div className="hero-avatar-wrap">
            <div className="hero-avatar">
              <img src={PROFILE_IMG} alt="Soumyadip Ruidas" className="hero-avatar-img"
                onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
              <span className="hero-avatar-fallback">SR</span>
            </div>
            <div className="hero-avatar-ring" />
          </div>
          <div className="hero-body">
            <p className="hero-eyebrow">Civil Assistant Surveyor</p>
            <h1 className="hero-name">Soumyadip<br />Ruidas</h1>
            <p className="hero-sub">Total Station &amp; Auto Level Expert</p>
            <p className="hero-tagline">Precision surveying for modern infrastructure</p>
            <div className="hero-chips">
              <span className="chip">Total Station</span>
              <span className="chip">Auto Level</span>
              <span className="chip">AutoCAD</span>
              <span className="chip">GIS Mapping</span>
            </div>
            <div className="hero-btns">
              <button className="btn primary" onClick={() => setShowCV(true)}>
                <FaEye /> View Full CV
              </button>
              <a
                href="/profile.png"
                download="Soumyadip_Ruidas_Resume.pdf"
                className="btn secondary"
                style={{ textDecoration: 'none' }}
                onClick={(e) => {
                  // Check if a resume PDF exists, else show alert
                  fetch('/Soumyadip_Ruidas_Resume.pdf', { method: 'HEAD' })
                    .then(res => {
                      if (res.ok) {
                        window.open('/Soumyadip_Ruidas_Resume.pdf', '_blank');
                      } else {
                        alert('Resume PDF টি এখনো upload করা হয়নি। public folder-এ "Soumyadip_Ruidas_Resume.pdf" নামে রাখুন।');
                      }
                      e.preventDefault();
                    })
                    .catch(() => {
                      alert('Resume PDF টি এখনো upload করা হয়নি। public folder-এ "Soumyadip_Ruidas_Resume.pdf" নামে রাখুন।');
                      e.preventDefault();
                    });
                }}
              >
                <FaDownload /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section ref={refs.about} className="section about">
        <div className="container">
          <SectionHeader icon={<FaUser />} title="Career Objective" />
          <blockquote className="objective">
            {personalData.objective}
          </blockquote>
          <div className="info-grid">
            <InfoCard icon={<FaEnvelope />} label="Email" value={personalData.email} />
            <InfoCard icon={<FaPhoneAlt />} label="Phone" value={personalData.phone} />
            <InfoCard icon={<FaCalendarAlt />} label="Date of birth" value={personalData.dob} />
            <InfoCard icon={<FaFlag />} label="Nationality" value={personalData.nationality} />
            <InfoCard icon={<FaLanguage />} label="Languages" value={personalData.languages.join(', ')} />
            <InfoCard icon={<FaMapMarkerAlt />} label="Address" value={personalData.address} />
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section ref={refs.skills} className="section skills">
        <div className="container">
          <SectionHeader icon={<FaCode />} title="Technical Skills" />
          <div className="skills-grid">
            {skills.map((s, i) => (
              <SkillBar key={i} skill={s} animate={skillsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section ref={refs.experience} className="section experience">
        <div className="container">
          <SectionHeader icon={<FaBriefcase />} title="Work Experience" />
          {experience.map((exp, i) => (
            <div className="exp-card" key={i}>
              <div className="exp-dot"><FaBuilding /></div>
              <div className="exp-body">
                <div className="exp-head">
                  <div>
                    <h3 className="exp-title">{exp.title}</h3>
                    <p className="exp-company">
                      <FaLocationArrow /> {exp.company} &nbsp;|&nbsp; {exp.location}
                    </p>
                  </div>
                  <span className="exp-period">
                    <FaCalendarWeek /> {exp.period}
                  </span>
                </div>
                <ul className="resp-list">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j}><FaCheckCircle className="check-icon" /> {r}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section ref={refs.projects} className="section projects">
        <div className="container">
          <SectionHeader icon={<FaProjectDiagram />} title="Key Projects" />
          <div className="projects-grid">
            {projects.map((p, i) => (
              <div className="proj-card" key={i}>
                <div className="proj-emoji">{p.emoji}</div>
                <div className="proj-year-badge">{p.year}</div>
                <h3 className="proj-name">{p.name}</h3>
                <p className="proj-role">{p.role}</p>
                <p className="proj-desc">{p.description}</p>
                <div className="proj-tags">
                  {p.technologies.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section ref={refs.education} className="section education">
        <div className="container">
          <SectionHeader icon={<FaGraduationCap />} title="Education" />
          <div className="edu-grid">
            {education.map((e, i) => (
              <div className="edu-card" key={i}>
                <div className="edu-emoji">{e.emoji}</div>
                <h3 className="edu-degree">{e.degree}</h3>
                <p className="edu-institution">{e.institution}</p>
                <p className="edu-board">{e.board}</p>
                <div className="edu-meta">
                  <span className="chip"><FaAward /> {e.percentage}</span>
                  <span className="chip"><FaCalendarAlt /> {e.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOBBIES ── */}
      <section className="section hobbies">
        <div className="container">
          <SectionHeader icon={<FaHeart />} title="Hobbies & Interests" />
          <div className="hobbies-row">
            {hobbies.map((h, i) => (
              <div className="hobby-chip" key={i}>
                {h.icon} {h.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section ref={refs.contact} className="section contact">
        <div className="container">
          <SectionHeader icon={<FaAddressCard />} title="Get In Touch" />
          <div className="contact-card">
            <h3>Let's connect</h3>
            <p className="contact-sub">I'm open to new opportunities and collaborations.</p>
            <div className="contact-list">
              <a href={`mailto:${personalData.email}`} className="contact-row">
                <FaEnvelope className="contact-icon" />
                <span>{personalData.email}</span>
              </a>
              <a href={`tel:${personalData.phone}`} className="contact-row">
                <FaPhoneAlt className="contact-icon" />
                <span>{personalData.phone}</span>
              </a>
              <div className="contact-row">
                <FaMapMarkerAlt className="contact-icon" />
                <span>{personalData.address}</span>
              </div>
            </div>
            <div className="social-row">
              <a href="#" className="social-btn" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" className="social-btn" aria-label="GitHub"><FaGithub /></a>
              <a href="#" className="social-btn" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Soumyadip Ruidas. All rights reserved.</p>
          <p className="footer-decl">
            I hereby declare that all the details furnished here are true to the best of my knowledge and belief.
          </p>
          <p className="footer-dev">
            Developed by <a href="https://faruk.dev" target="_blank" rel="noopener noreferrer" className="footer-dev-link">Faruk.dev</a>
          </p>
        </div>
      </footer>

      {/* ── CV MODAL ── */}
      {showCV && (
        <div className="modal-overlay" onClick={() => setShowCV(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <h2>📄 Curriculum Vitae</h2>
              <button className="modal-close" onClick={() => setShowCV(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <div className="cv-hero">
                <div className="cv-avatar">
                  <img src={PROFILE_IMG} alt="Soumyadip Ruidas" className="cv-avatar-img"
                    onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
                  <span className="cv-avatar-fallback">SR</span>
                </div>
                <div>
                  <h3>Soumyadip Ruidas</h3>
                  <p>Civil Assistant Surveyor</p>
                </div>
              </div>
              <CVSection title="Career Objective" icon={<FaUser />}>
                <p>{personalData.objective}</p>
              </CVSection>
              <CVSection title="Skills" icon={<FaCode />}>
                <ul className="cv-list">
                  <li>✅ Total Station &amp; Auto Level — Expert</li>
                  <li>✅ AutoCAD &amp; GIS Mapping</li>
                  <li>✅ Land Surveying &amp; Construction Layout</li>
                  <li>✅ Data Processing &amp; Quality Control</li>
                </ul>
              </CVSection>
              <CVSection title="Experience" icon={<FaBriefcase />}>
                <strong>Civil Assistant Surveyor</strong>
                <p>C&amp;C Consulting Firm, Kolkata | May 2025 – Present</p>
                <ul className="cv-list" style={{ marginTop: '0.5rem' }}>
                  <li>Topographic surveys using Total Station</li>
                  <li>Survey reports and layout plans</li>
                  <li>Assisting senior surveyors in projects</li>
                </ul>
              </CVSection>
              <CVSection title="Projects" icon={<FaProjectDiagram />}>
                <p><strong>Tata Steel, Kalinga Nagar, Odisha</strong> — Survey Assistant (2025)</p>
                <p style={{ marginTop: '0.25rem' }}>Land surveying and layout marking for industrial plant expansion.</p>
              </CVSection>
              <CVSection title="Education" icon={<FaGraduationCap />}>
                <ul className="cv-list">
                  <li>🎓 Higher Secondary: 58% (2022) — Daspur Vivekananda High School, WBBSE</li>
                  <li>📚 Secondary: 30% (2020) — Daspur Vivekananda High School, WBBSE</li>
                </ul>
              </CVSection>
              <CVSection title="Personal Details" icon={<FaAddressCard />}>
                <p>DOB: {personalData.dob} | Nationality: {personalData.nationality}</p>
                <p>Languages: {personalData.languages.join(', ')}</p>
                <p>Hobbies: Playing and watching cricket, photography</p>
              </CVSection>
              <div className="cv-declaration">
                <p>
                  <strong>Declaration:</strong> I hereby declare that all the details furnished here are
                  true to the best of my knowledge and belief.
                </p>
                <p className="cv-sig">— SOUMYADIP RUIDAS</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STYLES ── */}
      <style>{`
        /* ── Reset & tokens ── */
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --c-primary: #2c7da0;
          --c-primary-dark: #1f5068;
          --c-primary-light: #e8f4f9;
          --c-bg: #f5f7fa;
          --c-surface: #ffffff;
          --c-border: rgba(0,0,0,0.08);
          --c-text: #1a2332;
          --c-muted: #6b7a8d;
          --c-tag: #e8f4f9;
          --c-tag-text: #1f5068;
          --shadow-sm: 0 1px 4px rgba(0,0,0,0.06);
          --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
          --r: 14px;
          --r-sm: 8px;
          --transition: 0.25s ease;
        }

        [data-theme="dark"] {
          --c-bg: #0f172a;
          --c-surface: #1e293b;
          --c-border: rgba(255,255,255,0.08);
          --c-text: #e2e8f0;
          --c-muted: #94a3b8;
          --c-tag: rgba(44,125,160,0.2);
          --c-tag-text: #7dd3fc;
          --c-primary-light: rgba(44,125,160,0.12);
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
          background: var(--c-bg);
          color: var(--c-text);
          transition: background var(--transition), color var(--transition);
          line-height: 1.6;
        }

        /* ── Layout ── */
        .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

        .section { padding: 80px 0; }

        /* ── Navbar ── */
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: var(--c-surface);
          border-bottom: 1px solid var(--c-border);
          transition: background var(--transition);
        }

        .nav-inner {
          max-width: 1100px; margin: 0 auto; padding: 0 24px;
          height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
        }

        .logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }

        .logo-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: var(--c-primary); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 600; letter-spacing: -0.5px;
          flex-shrink: 0; overflow: hidden;
        }
        .logo-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .logo-avatar-fallback {
          display: none; align-items: center; justify-content: center;
          width: 100%; height: 100%; font-size: 13px; font-weight: 600;
        }

        .logo-name { font-size: 15px; font-weight: 600; color: var(--c-text); white-space: nowrap; }

        .nav-links {
          display: flex; list-style: none; gap: 4px; flex: 1; justify-content: center;
        }

        .nav-links button {
          background: none; border: none; cursor: pointer;
          padding: 6px 12px; border-radius: var(--r-sm);
          font-size: 14px; font-weight: 500; color: var(--c-muted);
          transition: color var(--transition), background var(--transition);
        }

        .nav-links button:hover { color: var(--c-primary); background: var(--c-primary-light); }
        .nav-links button.active { color: var(--c-primary); background: var(--c-primary-light); }

        .nav-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

        .btn-cv {
          display: flex; align-items: center; gap: 6px;
          padding: 7px 16px; border-radius: 40px;
          border: 1.5px solid var(--c-primary); background: var(--c-primary);
          color: #fff; font-size: 13px; font-weight: 500; cursor: pointer;
          transition: opacity var(--transition), transform var(--transition);
        }
        .btn-cv:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-theme {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid var(--c-border); background: var(--c-surface);
          color: var(--c-muted); cursor: pointer; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          transition: background var(--transition), color var(--transition);
        }
        .btn-theme:hover { background: var(--c-primary-light); color: var(--c-primary); }

        .btn-hamburger {
          display: none; width: 36px; height: 36px; border-radius: var(--r-sm);
          border: 1px solid var(--c-border); background: none;
          color: var(--c-text); cursor: pointer; font-size: 18px;
          align-items: center; justify-content: center;
        }

        .mobile-menu {
          display: none; flex-direction: column;
          border-top: 1px solid var(--c-border);
          background: var(--c-surface); padding: 8px 16px 16px;
          max-height: 0; overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
        }
        .mobile-menu.open { max-height: 400px; padding: 8px 16px 16px; }
        .mobile-menu button {
          background: none; border: none; cursor: pointer;
          padding: 10px 12px; border-radius: var(--r-sm);
          font-size: 15px; font-weight: 500; color: var(--c-muted);
          text-align: left; transition: color var(--transition), background var(--transition);
        }
        .mobile-menu button:hover,
        .mobile-menu button.active { color: var(--c-primary); background: var(--c-primary-light); }

        /* ── Section header ── */
        .section-header { margin-bottom: 40px; }
        .section-header h2 {
          font-size: 26px; font-weight: 600; color: var(--c-text);
          display: flex; align-items: center; gap: 10px;
        }
        .section-header h2 svg { color: var(--c-primary); }
        .section-divider {
          margin-top: 10px; height: 3px; width: 48px;
          background: var(--c-primary); border-radius: 2px;
        }

        /* ── Hero ── */
        .hero { min-height: calc(100vh - 64px); display: flex; align-items: center; }

        .hero-layout {
          display: flex; align-items: center; gap: 60px; flex-wrap: wrap;
          justify-content: center; padding: 60px 24px;
        }

        .hero-avatar-wrap { position: relative; flex-shrink: 0; }

        .hero-avatar {
          width: 200px; height: 200px; border-radius: 50%;
          background: var(--c-primary);
          display: flex; align-items: center; justify-content: center;
          font-size: 52px; font-weight: 600; color: #fff; letter-spacing: -2px;
          position: relative; z-index: 1; overflow: hidden;
        }
        .hero-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .hero-avatar-fallback {
          display: none; align-items: center; justify-content: center;
          width: 100%; height: 100%; font-size: 52px; font-weight: 600;
        }

        .hero-avatar-ring {
          position: absolute; inset: -10px; border-radius: 50%;
          border: 2px dashed var(--c-primary); opacity: 0.35;
          animation: spin 18s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .hero-eyebrow {
          font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--c-primary);
          margin-bottom: 10px;
        }

        .hero-name {
          font-size: clamp(36px, 5vw, 56px); font-weight: 700;
          line-height: 1.1; color: var(--c-text); margin-bottom: 14px;
        }

        .hero-sub {
          font-size: 16px; color: var(--c-muted); margin-bottom: 6px;
        }

        .hero-tagline {
          font-size: 14px; color: var(--c-muted); margin-bottom: 20px;
          font-style: italic;
        }

        .hero-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }

        .hero-btns { display: flex; flex-wrap: wrap; gap: 12px; }

        /* ── Buttons ── */
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 11px 24px; border-radius: 40px;
          font-size: 14px; font-weight: 500; cursor: pointer;
          transition: all var(--transition); border: 1.5px solid transparent;
        }
        .btn.primary {
          background: var(--c-primary); color: #fff; border-color: var(--c-primary);
        }
        .btn.primary:hover { background: var(--c-primary-dark); border-color: var(--c-primary-dark); transform: translateY(-2px); }
        .btn.secondary {
          background: transparent; color: var(--c-text); border-color: var(--c-border);
        }
        .btn.secondary:hover { border-color: var(--c-primary); color: var(--c-primary); transform: translateY(-2px); }

        /* ── Chips & tags ── */
        .chip {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 4px 12px; border-radius: 40px;
          font-size: 12px; font-weight: 500;
          background: var(--c-tag); color: var(--c-tag-text);
        }

        /* ── About ── */
        .objective {
          border-left: 3px solid var(--c-primary);
          padding: 16px 20px;
          background: var(--c-surface);
          border-radius: 0 var(--r-sm) var(--r-sm) 0;
          font-size: 15px; color: var(--c-muted); line-height: 1.8;
          margin-bottom: 28px;
          border-top: 1px solid var(--c-border);
          border-right: 1px solid var(--c-border);
          border-bottom: 1px solid var(--c-border);
        }

        .info-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px;
        }

        .info-card {
          background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r-sm); padding: 14px 16px;
          display: flex; align-items: flex-start; gap: 12px;
          transition: border-color var(--transition), transform var(--transition);
        }
        .info-card:hover { border-color: var(--c-primary); transform: translateX(4px); }
        .info-card svg { color: var(--c-primary); margin-top: 2px; flex-shrink: 0; }
        .info-card-body {}
        .info-label { font-size: 11px; color: var(--c-muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 2px; }
        .info-value { font-size: 13px; color: var(--c-text); line-height: 1.5; }

        /* ── Skills ── */
        .skills-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px;
        }

        .skill-card {
          background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r); padding: 18px;
          display: flex; align-items: flex-start; gap: 16px;
          transition: border-color var(--transition), box-shadow var(--transition);
        }
        .skill-card:hover { border-color: var(--c-primary); box-shadow: var(--shadow-md); }
        .skill-icon { font-size: 22px; color: var(--c-primary); flex-shrink: 0; margin-top: 2px; }
        .skill-info { flex: 1; }
        .skill-top { display: flex; justify-content: space-between; margin-bottom: 4px; }
        .skill-name { font-size: 14px; font-weight: 600; }
        .skill-pct { font-size: 13px; font-weight: 600; color: var(--c-primary); }
        .skill-desc { font-size: 12px; color: var(--c-muted); margin-bottom: 10px; }
        .skill-bar-bg { height: 5px; background: var(--c-border); border-radius: 3px; overflow: hidden; }
        .skill-bar-fill {
          height: 100%; background: var(--c-primary); border-radius: 3px;
          width: 0; transition: width 1.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* ── Experience ── */
        .exp-card {
          display: flex; gap: 20px; margin-bottom: 20px;
        }

        .exp-dot {
          width: 48px; height: 48px; border-radius: 50%;
          background: var(--c-primary); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; flex-shrink: 0; box-shadow: var(--shadow-sm);
        }

        .exp-body {
          flex: 1; background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r); padding: 20px;
          transition: border-color var(--transition);
        }
        .exp-body:hover { border-color: var(--c-primary); }

        .exp-head {
          display: flex; justify-content: space-between; align-items: flex-start;
          flex-wrap: wrap; gap: 8px; margin-bottom: 12px;
        }

        .exp-title { font-size: 17px; font-weight: 600; margin-bottom: 4px; }

        .exp-company { font-size: 13px; color: var(--c-muted); display: flex; align-items: center; gap: 6px; }

        .exp-period {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--c-primary); background: var(--c-primary-light);
          padding: 4px 12px; border-radius: 40px; white-space: nowrap; font-weight: 500;
        }

        .resp-list { list-style: none; }
        .resp-list li {
          display: flex; align-items: flex-start; gap: 8px;
          font-size: 13px; color: var(--c-muted); padding: 5px 0;
          border-bottom: 1px solid var(--c-border);
        }
        .resp-list li:last-child { border: none; }
        .check-icon { color: #22c55e; flex-shrink: 0; margin-top: 3px; }

        /* ── Projects ── */
        .projects-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;
        }

        .proj-card {
          background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r); padding: 22px;
          position: relative;
          transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
          cursor: default;
        }
        .proj-card:hover { border-color: var(--c-primary); transform: translateY(-6px); box-shadow: var(--shadow-md); }

        .proj-emoji { font-size: 32px; margin-bottom: 14px; }

        .proj-year-badge {
          position: absolute; top: 18px; right: 18px;
          background: var(--c-primary); color: #fff;
          font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 40px;
        }

        .proj-name { font-size: 15px; font-weight: 600; margin-bottom: 4px; }
        .proj-role { font-size: 12px; color: var(--c-primary); font-weight: 500; margin-bottom: 10px; }
        .proj-desc { font-size: 13px; color: var(--c-muted); margin-bottom: 14px; line-height: 1.6; }
        .proj-tags { display: flex; flex-wrap: wrap; gap: 6px; }

        .tag {
          font-size: 11px; padding: 3px 10px; border-radius: 40px;
          background: var(--c-tag); color: var(--c-tag-text); font-weight: 500;
        }

        /* ── Education ── */
        .edu-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;
        }

        .edu-card {
          background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r); padding: 24px; text-align: center;
          transition: border-color var(--transition), transform var(--transition);
        }
        .edu-card:hover { border-color: var(--c-primary); transform: translateY(-4px); }
        .edu-emoji { font-size: 36px; margin-bottom: 12px; }
        .edu-degree { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
        .edu-institution { font-size: 13px; color: var(--c-muted); }
        .edu-board { font-size: 12px; color: var(--c-muted); margin-bottom: 14px; }
        .edu-meta { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }

        /* ── Hobbies ── */
        .hobbies-row { display: flex; flex-wrap: wrap; gap: 10px; }

        .hobby-chip {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 18px; border-radius: 40px;
          background: var(--c-surface); border: 1px solid var(--c-border);
          font-size: 13px; color: var(--c-muted);
          cursor: default;
          transition: all var(--transition);
        }
        .hobby-chip:hover { background: var(--c-primary); color: #fff; border-color: var(--c-primary); }
        .hobby-chip svg { font-size: 14px; }

        /* ── Contact ── */
        .contact-card {
          max-width: 560px; margin: 0 auto;
          background: var(--c-surface); border: 1px solid var(--c-border);
          border-radius: var(--r); padding: 32px; text-align: center;
        }
        .contact-card h3 { font-size: 20px; font-weight: 600; margin-bottom: 6px; }
        .contact-sub { font-size: 14px; color: var(--c-muted); margin-bottom: 24px; }
        .contact-list { display: flex; flex-direction: column; gap: 0; margin-bottom: 24px; text-align: left; }
        .contact-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 13px 0; border-bottom: 1px solid var(--c-border);
          font-size: 13px; color: var(--c-text); text-decoration: none;
          transition: color var(--transition);
        }
        .contact-row:last-child { border: none; }
        .contact-row:hover { color: var(--c-primary); }
        .contact-icon { color: var(--c-primary); flex-shrink: 0; margin-top: 2px; }
        .social-row { display: flex; justify-content: center; gap: 12px; }
        .social-btn {
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid var(--c-border); background: none;
          color: var(--c-muted); font-size: 18px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          text-decoration: none;
          transition: all var(--transition);
        }
        .social-btn:hover { background: var(--c-primary); color: #fff; border-color: var(--c-primary); transform: translateY(-3px); }

        /* ── Footer ── */
        .footer {
          background: var(--c-primary-dark); color: rgba(255,255,255,0.85);
          text-align: center; padding: 28px 24px;
          font-size: 13px; line-height: 1.7;
        }
        .footer-decl { margin-top: 6px; opacity: 0.65; font-size: 12px; }
        .footer-dev { margin-top: 12px; font-size: 12px; opacity: 0.7; }
        .footer-dev-link {
          color: #fff; font-weight: 600; text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.4);
          transition: opacity 0.2s;
        }
        .footer-dev-link:hover { opacity: 1; border-bottom-color: #fff; }

        /* ── CV Modal ── */
        .modal-overlay {
          position: fixed; inset: 0; z-index: 500;
          background: rgba(0,0,0,0.6); backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .modal {
          background: var(--c-surface); border-radius: 20px;
          max-width: 600px; width: 100%; max-height: 85vh;
          overflow-y: auto; box-shadow: 0 24px 48px rgba(0,0,0,0.25);
          animation: slideUp 0.3s ease;
        }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        .modal-head {
          display: flex; justify-content: space-between; align-items: center;
          padding: 20px 24px; border-bottom: 1px solid var(--c-border);
          position: sticky; top: 0; background: var(--c-surface); z-index: 1;
        }
        .modal-head h2 { font-size: 18px; font-weight: 600; }
        .modal-close {
          width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--c-border);
          background: none; cursor: pointer; color: var(--c-muted); font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          transition: all var(--transition);
        }
        .modal-close:hover { background: var(--c-primary); color: #fff; border-color: var(--c-primary); }
        .modal-body { padding: 24px; }
        .cv-hero { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
        .cv-avatar {
          width: 60px; height: 60px; border-radius: 50%; flex-shrink: 0;
          background: var(--c-primary); color: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; font-weight: 600; overflow: hidden;
        }
        .cv-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .cv-avatar-fallback {
          display: none; align-items: center; justify-content: center;
          width: 100%; height: 100%; font-size: 18px; font-weight: 600;
        }
        .cv-hero h3 { font-size: 17px; font-weight: 600; }
        .cv-hero p { font-size: 13px; color: var(--c-muted); }
        .cv-section { margin-bottom: 20px; }
        .cv-section-head {
          display: flex; align-items: center; gap: 8px;
          font-size: 14px; font-weight: 600; color: var(--c-primary);
          border-left: 3px solid var(--c-primary); padding-left: 10px;
          margin-bottom: 10px;
        }
        .cv-section p, .cv-section strong { font-size: 13px; color: var(--c-muted); line-height: 1.7; }
        .cv-section strong { color: var(--c-text); }
        .cv-list { list-style: none; }
        .cv-list li { font-size: 13px; color: var(--c-muted); padding: 4px 0; }
        .cv-declaration {
          border-top: 1px dashed var(--c-border); padding-top: 16px; text-align: center;
          font-size: 13px; color: var(--c-muted);
        }
        .cv-sig { font-style: italic; margin-top: 8px; font-weight: 600; color: var(--c-text); }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .btn-hamburger { display: flex; }
          .mobile-menu { display: flex; }
          .hero-layout { gap: 32px; padding: 40px 0; }
          .hero-avatar { width: 140px; height: 140px; font-size: 36px; }
          .hero-name { font-size: 32px; }
          .section { padding: 56px 0; }
          .exp-card { flex-direction: column; gap: 12px; }
          .exp-dot { align-self: flex-start; }
          .btn-cv span { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-avatar-ring { animation: none; }
          .skill-bar-fill { transition: none; }
        }
      `}</style>
    </div>
  );
};

/* ── Helper components ── */
function SectionHeader({ icon, title }) {
  return (
    <div className="section-header">
      <h2>{icon} {title}</h2>
      <div className="section-divider" />
    </div>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="info-card">
      {icon}
      <div className="info-card-body">
        <div className="info-label">{label}</div>
        <div className="info-value">{value}</div>
      </div>
    </div>
  );
}

function CVSection({ title, icon, children }) {
  return (
    <div className="cv-section">
      <div className="cv-section-head">{icon} {title}</div>
      {children}
    </div>
  );
}

export default App;