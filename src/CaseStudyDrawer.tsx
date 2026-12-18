import React, { useEffect } from 'react';
import { type FeaturedProject } from './projectsData';

interface CaseStudyDrawerProps {
  project: FeaturedProject | null;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function CaseStudyDrawer({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onSelectIndex,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((projectIndex + 1) % totalProjects);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((projectIndex - 1 + totalProjects) % totalProjects);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projectIndex, totalProjects, onClose, onSelectIndex]);

  if (!project) return null;

  const { caseStudy } = project;
  const prevIndex = (projectIndex - 1 + totalProjects) % totalProjects;
  const nextIndex = (projectIndex + 1) % totalProjects;

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-drawer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <div className="drawer-header-meta">
            <div className="drawer-kicker-row">
              <span className={`status-indicator status-${project.statusTone}`}>
                {project.status}
              </span>
              <span className="drawer-counter">
                {String(projectIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
              </span>
            </div>
            <h2 id="case-study-drawer-title" className="drawer-title">
              {project.title}
            </h2>
            <div className="drawer-subtitle-row">
              <span className="drawer-role">{project.role}</span>
              {project.url && (
                <>
                  <span className="meta-dot" aria-hidden="true">·</span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-external-link"
                  >
                    <span>{project.urlLabel || project.url}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-metrics-grid">
            {caseStudy.metrics.map((metric) => (
              <div key={metric.label} className="drawer-metric-card">
                <div className="drawer-metric-value">{metric.value}</div>
                <div className="drawer-metric-label">{metric.label}</div>
                <div className="drawer-metric-detail">{metric.detail}</div>
              </div>
            ))}
          </div>

          <div className="drawer-section">
            <div className="drawer-section-label">{caseStudy.flowTitle}</div>
            <div className="flow-diagram">
              {caseStudy.flowSteps.map((node, idx) => (
                <React.Fragment key={node.step}>
                  <div className="flow-node">
                    <div className="flow-step-num">{node.step}</div>
                    <div className="flow-node-title">{node.title}</div>
                    <p className="flow-node-detail">{node.detail}</p>
                  </div>
                  {idx < caseStudy.flowSteps.length - 1 && (
                    <div className="flow-connector" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="13 6 19 12 13 18"></polyline>
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="drawer-section">
            <div className="drawer-section-label">User Behavior &amp; Data Signal</div>
            <p className="drawer-prose">{caseStudy.behaviorSignal}</p>
          </div>

          <div className="drawer-section">
            <div className="drawer-section-label">Product &amp; UX Decisions</div>
            <ul className="drawer-decisions-list">
              {caseStudy.productDecisions.map((decision, idx) => (
                <li key={idx}>{decision}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-section drawer-outcome-block">
            <div className="drawer-section-label">Measured Outcome &amp; Status</div>
            <p className="drawer-prose">{caseStudy.outcome}</p>
          </div>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectIndex(prevIndex)}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Previous</span>
          </button>

          <span className="drawer-keyboard-hint">Esc to close · Arrow keys to browse</span>

          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectIndex(nextIndex)}
          >
            <span>Next</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </aside>
    </div>
  );
}
