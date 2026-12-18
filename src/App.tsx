import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import CaseStudyDrawer from './CaseStudyDrawer';
import {
  profileInfo,
  heroMetrics,
  careerTimeline,
  earlierExperience,
  featuredProjects,
  archivedProjects,
  skillGroups,
  educationList,
  type BadgeType,
} from './projectsData';

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
      staggerChildren: 0.06,
    },
  },
};

const workflowSteps = [
  {
    title: 'Behavior & Funnel Discovery',
    items: [
      'GA4 funnel & drop-off analysis',
      'Search intent & AEO/SEO audits',
      'User interviews & usability tests',
      'Decisions from behavior, not gut feel',
    ],
  },
  {
    title: 'Pricing & Conversion Strategy',
    items: [
      'Pricing & paywall experimentation',
      'Mobile & telco checkout flows',
      'Unit economics (ARPU, LTV, CAC)',
    ],
  },
  {
    title: 'UX/UI & Validation',
    items: [
      'Information architecture & user flows',
      'Clickable prototypes (Figma & web)',
      'Clear functional specs for delivery',
    ],
  },
  {
    title: 'AI Shipping & Growth',
    items: [
      '0-to-1 AI & RAG product delivery',
      'Accuracy guardrails & prompt evals',
      'Post-launch tracking & iteration',
    ],
  },
];

const MBTIBar = ({ left, right, percent }: { left: string; right: string; percent: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600 }}>
      <span style={{ color: percent >= 50 ? 'var(--text)' : 'var(--muted)' }}>{left}</span>
      <span style={{ color: percent < 50 ? 'var(--text)' : 'var(--muted)' }}>{right}</span>
    </div>
    <div style={{ height: '7px', background: 'var(--bg)', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
      <div style={{ width: `${percent}%`, background: '#64748b' }}></div>
      <div style={{ width: `${100 - percent}%`, background: 'rgba(255,255,255,0.05)' }}></div>
    </div>
    <div className="mbti-percents">
      <span>{percent}%</span>
      <span>{100 - percent}%</span>
    </div>
  </div>
);

export default function App() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const [isArchiveExpanded, setIsArchiveExpanded] = useState(false);
  const [isPersonalityExpanded, setIsPersonalityExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeFilter, setActiveFilter] = useState<BadgeType | null>(null);

  const filteredArchivedProjects = activeFilter
    ? archivedProjects.filter((p) => p.badge === activeFilter)
    : archivedProjects;

  const selectedProject =
    selectedProjectIndex !== null ? featuredProjects[selectedProjectIndex] : null;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    const sections = ['hero', 'experience', 'portfolio', 'skills', 'workflow'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  return (
    <div className="main-layout">
      <header className="top-nav">
        <div className="nav-logo">
          <a href="#hero" className="nav-brand-link">
            {profileInfo.shortName}
          </a>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#hero" className={`contact-item ${activeSection === 'hero' ? 'active' : ''}`}>Profile</a>
          <a href="#experience" className={`contact-item ${activeSection === 'experience' ? 'active' : ''}`}>Experience</a>
          <a href="#portfolio" className={`contact-item ${activeSection === 'portfolio' ? 'active' : ''}`}>Projects</a>
          <a href="#skills" className={`contact-item ${activeSection === 'skills' ? 'active' : ''}`}>Skills</a>
          <a href="#workflow" className={`contact-item ${activeSection === 'workflow' ? 'active' : ''}`}>How I Work</a>
        </nav>
      </header>

      <main className="content-pane">
        <motion.section
          id="hero"
          className="hero-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.div variants={itemVariants} className="hero-location">
            <span>{profileInfo.location}</span>
            <span className="meta-dot" aria-hidden="true">·</span>
            <span>AI Product Leadership · Business &amp; Conversion Mindset</span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="hero-title">
            {profileInfo.fullName}
            <br />
            <span className="hero-headline">{profileInfo.headline}</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="bio-text">
            {profileInfo.bio}
          </motion.p>
          <motion.div variants={itemVariants} className="contact-stack">
            <a href={`tel:${profileInfo.phoneHref}`} className="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              {profileInfo.phoneDisplay}
            </a>
            <a href={`mailto:${profileInfo.email}`} className="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              {profileInfo.email}
            </a>
            <a href={profileInfo.portfolioUrl} target="_blank" rel="noreferrer" className="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              {profileInfo.portfolioDisplay}
            </a>
            <a href={profileInfo.linkedinUrl} target="_blank" rel="noreferrer" className="contact-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="contact-icon">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
              LinkedIn
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-stat-strip" aria-label="Key impact metrics">
            {heroMetrics.map((metric) => (
              <div key={metric.id} className="hero-stat-cell">
                <div className="hero-stat-value">{metric.value}</div>
                <div className="hero-stat-label">{metric.label}</div>
                <div className="hero-stat-context">{metric.context}</div>
              </div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.span variants={itemVariants} className="section-label">Career Timeline</motion.span>
          <div className="timeline-list">
            {careerTimeline.map((item) => (
              <motion.article key={item.id} variants={itemVariants} className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-company-row">
                      <h3 className="timeline-company">{item.company}</h3>
                      {item.location && (
                        <>
                          <span className="meta-dot" aria-hidden="true">·</span>
                          <span className="timeline-location">{item.location}</span>
                        </>
                      )}
                    </div>
                    <div className="timeline-role">{item.role}</div>
                    {item.note && <div className="timeline-note">{item.note}</div>}
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <motion.div variants={itemVariants} className="earlier-experience-card">
            <div className="project-section-title" style={{ marginBottom: '12px' }}>Earlier Experience</div>
            <div className="earlier-experience-list">
              {earlierExperience.map((item) => (
                <div key={item.id} className="earlier-experience-row">
                  <div className="earlier-experience-main">
                    <strong>{item.company}</strong>
                    <span className="earlier-experience-role">{item.role}</span>
                    {item.note && <span className="earlier-experience-note">({item.note})</span>}
                  </div>
                  <span className="earlier-experience-period">{item.period}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <div className="section-heading-row">
            <motion.span variants={itemVariants} className="section-label" style={{ marginBottom: 0 }}>
              Featured Projects &amp; Case Studies
            </motion.span>
            <span className="section-hint">Select any project for metrics, user flow &amp; product decisions</span>
          </div>

          <div className="featured-projects-grid">
            {featuredProjects.map((project, index) => (
              <div
                className="project-card featured-project-card clickable-case-study"
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProjectIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProjectIndex(index);
                  }
                }}
              >
                <div className="project-header">
                  <div className="project-title-wrap">
                    <h3>{project.title}</h3>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="project-external-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{project.urlLabel || project.url}</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                      </a>
                    )}
                  </div>
                  <span className={`status-indicator status-${project.statusTone}`}>{project.status}</span>
                </div>

                <div className="project-role-line">{project.role}</div>

                <div className="card-metric-row">
                  {project.cardMetrics.map((m) => (
                    <div key={m.label} className="card-metric-item">
                      <span className="card-metric-value">{m.value}</span>
                      <span className="card-metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                <p className="featured-project-summary">{project.summary}</p>

                <ul className="project-highlights-list">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>

                {project.recentProgress && (
                  <div className="project-progress-box">
                    <div className="project-section-title" style={{ marginBottom: '4px' }}>Recent Progress</div>
                    <p className="project-text">{project.recentProgress}</p>
                  </div>
                )}

                <div className="case-study-cta-row">
                  <span>View case study &amp; flow</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="archive-wrapper">
            <button
              type="button"
              className="archive-toggle-card"
              onClick={() => setIsArchiveExpanded((prev) => !prev)}
              aria-expanded={isArchiveExpanded}
            >
              <div className="archive-toggle-text">
                <h3>Earlier Product Archive ({archivedProjects.length} Products)</h3>
                <p>Additional B2B trading tools, internal ops platforms, and shared data infrastructure from earlier roles.</p>
              </div>
              <span className="archive-toggle-icon">{isArchiveExpanded ? '-' : '+'}</span>
            </button>

            {isArchiveExpanded && (
              <div className="archive-content">
                <div className="portfolio-legend" role="tablist" aria-label="Filter archived products">
                  <button
                    type="button"
                    className={`portfolio-legend-item ${activeFilter === null ? 'active' : ''}`}
                    onClick={() => setActiveFilter(null)}
                  >
                    All Archived ({archivedProjects.length})
                  </button>
                  <button
                    type="button"
                    className={`portfolio-legend-item ${activeFilter === 'B2B' ? 'active' : ''}`}
                    onClick={() => setActiveFilter(activeFilter === 'B2B' ? null : 'B2B')}
                  >
                    <span className="badge badge-B2B">B2B</span> Business / trader tool
                  </button>
                  <button
                    type="button"
                    className={`portfolio-legend-item ${activeFilter === 'INTERNAL' ? 'active' : ''}`}
                    onClick={() => setActiveFilter(activeFilter === 'INTERNAL' ? null : 'INTERNAL')}
                  >
                    <span className="badge badge-INTERNAL">INTERNAL</span> Ops &amp; backoffice
                  </button>
                  <button
                    type="button"
                    className={`portfolio-legend-item ${activeFilter === 'INFRA' ? 'active' : ''}`}
                    onClick={() => setActiveFilter(activeFilter === 'INFRA' ? null : 'INFRA')}
                  >
                    <span className="badge badge-INFRA">INFRA</span> Platform &amp; data layer
                  </button>
                </div>

                <div className="portfolio-grid">
                  {filteredArchivedProjects.map((project) => (
                    <div className="project-card" key={project.id}>
                      <div className="project-header">
                        <h3>{project.title}</h3>
                        <span className={`badge badge-${project.badge}`}>{project.badge}</span>
                      </div>
                      {project.role && (
                        <div className="project-role-line">Role: {project.role}</div>
                      )}
                      <p>{project.desc}</p>

                      <div className="project-section-title">Features</div>
                      <div className="project-features">
                        {project.features.map((feature, idx) => (
                          <span key={idx} className="feature-tag">{feature}</span>
                        ))}
                      </div>

                      {(project.businessImpact || project.strategy) && (
                        <div className="project-impact-strategy">
                          {project.businessImpact && (
                            <div className="impact-block">
                              <div className="project-section-title">Business Impact</div>
                              <div className="project-text">{project.businessImpact}</div>
                            </div>
                          )}
                          {project.strategy && (
                            <div className="impact-block">
                              <div className="project-section-title">Strategy</div>
                              <div className="project-text">{project.strategy}</div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="project-section-title">Tech Stack</div>
                      <div className="project-tech-tags">
                        {project.techStack.split(' · ').map((tech, idx) => (
                          <span key={idx} className="tech-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.section>

        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.span variants={itemVariants} className="section-label">Core Competencies</motion.span>
          <div className="skills-matrix-grid">
            {skillGroups.map((group) => (
              <motion.div key={group.id} variants={itemVariants} className="skill-group-card">
                <h4>{group.title}</h4>
                <div className="skill-group-list">
                  {group.skills.map((skill, idx) => (
                    <React.Fragment key={skill}>
                      <span className="skill-item-text">{skill}</span>
                      {idx < group.skills.length - 1 && (
                        <span className="skill-sep" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.span variants={itemVariants} className="section-label">Education</motion.span>
          <div className="education-grid">
            {educationList.map((edu) => (
              <motion.div key={edu.id} variants={itemVariants} className="education-card">
                <div className="education-header">
                  <h4>{edu.institution}</h4>
                  <span className="timeline-period">{edu.period}</span>
                </div>
                <p className="education-degree">{edu.degree}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="workflow"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.span variants={itemVariants} className="section-label">How I Work: Evidence Over Assumptions</motion.span>
          <motion.div variants={itemVariants} className="workflow-diagram">
            {workflowSteps.map((step, index, array) => (
              <React.Fragment key={step.title}>
                <div className="workflow-item workflow-step">
                  <div className="workflow-step-label">
                    0{index + 1}
                  </div>
                  <h4>{step.title}</h4>
                  <ul>
                    {step.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                {index < array.length - 1 && (
                  <div className="workflow-arrow" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="personality"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0 }}
          variants={sectionVariants}
        >
          <motion.button
            type="button"
            variants={itemVariants}
            className="personality-card clickable"
            onClick={() => setIsPersonalityExpanded(!isPersonalityExpanded)}
            aria-expanded={isPersonalityExpanded}
          >
            <div className="personality-header" style={{ marginBottom: isPersonalityExpanded ? '16px' : '0' }}>
              <h3>Personality Profile: ESTJ-T</h3>
              <span className="archive-toggle-icon">{isPersonalityExpanded ? '-' : '+'}</span>
            </div>

            {isPersonalityExpanded && (
              <div className="mbti-bars">
                <MBTIBar left="Extraverted" right="Introverted" percent={58} />
                <MBTIBar left="Sensing" right="Intuitive" percent={70} />
                <MBTIBar left="Thinking" right="Feeling" percent={80} />
                <MBTIBar left="Judging" right="Perceiving" percent={75} />
                <MBTIBar left="Turbulent" right="Assertive" percent={60} />
              </div>
            )}
          </motion.button>
        </motion.section>

        <footer className="tech-stack-footer">
          <p><strong>{profileInfo.fullName}</strong></p>
          <p>{profileInfo.location}</p>
          <p>Built with <strong>React</strong> &amp; <strong>TypeScript</strong></p>
          <p>Hosted on <strong>Netlify</strong></p>
        </footer>
      </main>

      <CaseStudyDrawer
        project={selectedProject}
        projectIndex={selectedProjectIndex ?? 0}
        totalProjects={featuredProjects.length}
        onClose={() => setSelectedProjectIndex(null)}
        onSelectIndex={(idx) => setSelectedProjectIndex(idx)}
      />
    </div>
  );
}
