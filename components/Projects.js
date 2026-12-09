'use client';

import { useState } from 'react';

const projects = [
  {
    num: '01',
    title: 'Zaplane — Workflow Automation',
    desc: 'A visual workflow automation platform for WordPress connecting LMS platforms, CRMs, eCommerce systems and AI services.',
    tags: ['WordPress plugin', 'PHP / React', 'OAuth2', 'Webhooks'],
    link: 'https://zaplane.app',
    detail: 'Zaplane is a WordPress-native workflow builder. Its integration layer connects triggers and actions through a shared PHP architecture, with API authentication, webhook handling, execution logs and workflow controls.',
    type: 'Platform engineering',
  },
  {
    num: '02',
    title: 'Integration Engine Core',
    desc: 'The shared IntegrationBase contract that powers Zaplane apps. Handles dynamic query fields, token refreshes, and API pagination natively.',
    tags: ['Backend Architecture', 'REST APIs', 'OOP PHP'],
    link: 'https://github.com/rofiqulislamrimon',
    detail: 'A reusable integration architecture for provider-specific triggers and actions, keeping authentication, dynamic fields and execution behaviour consistent across services.',
    type: 'PHP architecture',
  },
];

const integrations = [
  'WhatsApp', 'Slack', 'Telegram', 'WooCommerce', 'Zoom',
  'Google Meet', 'Trello', 'FluentCRM', 'StoreEngine',
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects">
      <div className="container">
        <div className="section-number">05 / Featured Work</div>
        <div className="section-head" data-reveal>
          <h2>Selected projects.</h2>
          <p>A mix of core automation engines, backend architectures, and API integrations.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.num} className="project-card card project-motion-card" data-reveal data-tilt>
              <div className="project-card-top"><span className="project-num">{project.num}</span><span className="project-type">{project.type}</span></div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="integration-list">
                {project.tags.map((tag) => <span key={tag} className="integration-chip">{tag}</span>)}
              </div>
              <div className="project-card-actions">
                <button type="button" className="text-action" onClick={() => setSelected(project)}>Explore details <span aria-hidden="true">↗</span></button>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-action">Open project <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>

        <div className="card integrations-card" data-reveal data-tilt>
          <div className="integration-heading"><span className="eyebrow">Connected ecosystem</span><h3>Integrations I've worked on</h3></div>
          <div className="integration-list">
            {integrations.map((name) => <span key={name} className="integration-chip">{name}</span>)}
          </div>
        </div>
      </div>

      {selected && (
        <div className="case-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}>
          <section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-modal-title">
            <button type="button" className="case-modal-close" onClick={() => setSelected(null)} aria-label="Close project details">×</button>
            <span className="eyebrow">{selected.type}</span>
            <h2 id="case-modal-title">{selected.title}</h2>
            <p>{selected.detail}</p>
            <div className="integration-list">{selected.tags.map((tag) => <span className="integration-chip" key={tag}>{tag}</span>)}</div>
            <a className="btn btn-solid" href={selected.link} target="_blank" rel="noopener noreferrer">View project ↗</a>
          </section>
        </div>
      )}
    </section>
  );
}
