'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const projects = [
  {
    title: 'Zaplane',
    group: 'Kodezen Projects',
    desc: 'WordPress-native workflow automation platform for connecting plugins and external services through triggers, actions, conditions, webhooks, and execution logs.',
    tags: ['WordPress', 'PHP', 'React', 'REST API', 'Webhooks'],
    link: 'https://zaplane.app',
    linkLabel: 'Visit platform',
    detail: 'I work on Zaplane as part of the Kodezen product ecosystem, focusing on WordPress integrations, backend architecture, trigger and action execution, API authentication, webhook handling, and workflow reliability.',
    type: 'Workflow automation platform',
    featured: true,
  },
  {
    title: 'Kodezen Content',
    group: 'Kodezen Projects',
    desc: 'A Kodezen content and documentation project that supports product knowledge, technical articles, and integration-related publishing.',
    tags: ['Content', 'Documentation', 'WordPress'],
    detail: 'Contributed to work in the Kodezen Content repository. The repository is part of the wider Kodezen project workflow.',
    type: 'Content project',
  },
  {
    title: 'StoreEngine',
    group: 'Kodezen Projects',
    desc: 'A Kodezen product in the WordPress and eCommerce ecosystem.',
    tags: ['WordPress', 'eCommerce', 'PHP'],
    detail: 'Worked on the StoreEngine project as part of Kodezen development. My portfolio groups its related extensions and editions under the same product ecosystem.',
    type: 'WordPress product',
  },
  {
    title: 'StoreEngine Pro',
    group: 'Kodezen Projects',
    desc: 'The Pro edition within the StoreEngine product family.',
    tags: ['WordPress', 'eCommerce', 'Product Development'],
    detail: 'Contributed to the StoreEngine Pro codebase as part of the Kodezen project work.',
    type: 'WordPress product extension',
  },
  {
    title: 'StoreEngine Bricks Addons',
    group: 'Kodezen Projects',
    desc: 'An add-on project connecting StoreEngine with the Bricks builder ecosystem.',
    tags: ['WordPress', 'Bricks Builder', 'Add-ons'],
    detail: 'Worked on the StoreEngine Bricks Addons repository as part of the Kodezen product ecosystem.',
    type: 'Builder integration',
  },
  {
    title: 'StoreEngine Elementor Addons',
    group: 'Kodezen Projects',
    desc: 'An add-on project for the StoreEngine and Elementor ecosystem.',
    tags: ['WordPress', 'Elementor', 'Add-ons'],
    detail: 'Worked on the StoreEngine Elementor Addons repository as part of the Kodezen product ecosystem.',
    type: 'Builder integration',
  },
  {
    title: 'Easy Content Manager',
    group: 'Kodezen Projects',
    desc: 'A Kodezen WordPress content-management project.',
    tags: ['WordPress', 'PHP', 'Content Management'],
    detail: 'Contributed to the Easy Content Manager repository as part of Kodezen development work.',
    type: 'WordPress plugin',
  },
  {
    title: 'ZenReset',
    group: 'Kodezen Projects',
    desc: 'A Kodezen project focused on WordPress reset and site-management workflows.',
    tags: ['WordPress', 'PHP', 'Admin Tools'],
    detail: 'Worked on the ZenReset repository within the Kodezen project ecosystem.',
    type: 'WordPress utility',
  },
  {
    title: 'GameEngine',
    group: 'Kodezen Projects',
    desc: 'A Kodezen software project in the GameEngine product family.',
    tags: ['PHP', 'WordPress', 'Product Development'],
    detail: 'Contributed to the GameEngine repository as part of Kodezen development work.',
    type: 'Software product',
  },
  {
    title: 'GameEngine Pro',
    group: 'Kodezen Projects',
    desc: 'The Pro edition within the Kodezen GameEngine product family.',
    tags: ['PHP', 'Product Development', 'Pro Edition'],
    detail: 'Worked on the GameEngine Pro repository as part of the Kodezen product ecosystem.',
    type: 'Software product extension',
  },
  {
    title: 'Kodezen MCP for WordPress',
    group: 'Kodezen Projects',
    desc: 'A Kodezen project connecting WordPress workflows with Model Context Protocol tooling.',
    tags: ['WordPress', 'MCP', 'Developer Tools'],
    detail: 'Contributed to the Kodezen MCP for WordPress repository, which is part of the team\'s developer-tooling work.',
    type: 'Developer tooling',
  },
  {
    title: 'Voice Control for Android',
    group: 'Personal Projects',
    desc: 'An Android voice assistant combining speech recognition, Bangla and English command parsing, AI-assisted responses, and accessibility-based device control.',
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Vosk / Whisper'],
    detail: 'The Android codebase includes speech engines such as Vosk and Whisper, an AI agent, multilingual command parsing, accessibility-based screen control, app launching, calling and messaging flows, voice-lock features, and configurable IoT webhook commands. The repository is private.',
    type: 'Android application',
    featured: true,
    private: true,
  },
  {
    title: 'Zaplane Integration Toolkit',
    group: 'Personal Projects',
    desc: 'A developer workflow for discovering WordPress plugin capabilities, building Zaplane integrations, and validating them through repeatable tests.',
    tags: ['PHP', 'Playwright', 'WP-CLI', 'Integration QA'],
    detail: 'This toolkit contains an integration-development skill, preflight scripts, plugin-discovery and review guides, WordPress CLI helpers, and a Playwright end-to-end harness. Its test workflow validates real trigger events and action execution against a local WordPress installation. The repository is private.',
    type: 'Developer tooling',
    featured: true,
    private: true,
  },
  {
    title: 'Personal Portfolio Website',
    group: 'Personal Projects',
    desc: 'My personal developer portfolio, built to present my WordPress, PHP, Android, and software development work.',
    tags: ['Next.js', 'React', 'JavaScript', 'CSS'],
    link: 'https://github.com/rofiqulislamrimon/personalsite',
    linkLabel: 'View source',
    detail: 'The portfolio website is built with Next.js and React and presents selected projects, professional experience, skills, and contact information.',
    type: 'Personal website',
    featured: true,
  },
  {
    title: 'KZ SiteMaster',
    group: 'Personal Projects',
    desc: 'A WordPress developer utility plugin for database, site, and WooCommerce reset operations from the admin area.',
    tags: ['WordPress Plugin', 'PHP 7.4+', 'Admin Tools', 'WooCommerce'],
    link: 'https://github.com/rofiqulislamrimon/kz-siteMaster',
    linkLabel: 'View source',
    detail: 'The plugin is organized into admin modules for database reset, site reset, and WooCommerce reset workflows, supported by shared helpers and admin menu components. Its plugin header declares PHP 7.4 as the minimum requirement.',
    type: 'WordPress developer tool',
    featured: true,
  },
  {
    title: 'Kodezen Cafe',
    group: 'Personal Projects',
    desc: 'A WordPress cafe-management plugin with custom content types, product and stock metadata, order management, customer roles, and frontend order forms.',
    tags: ['WordPress Plugin', 'PHP 8+', 'Custom Post Types', 'AJAX'],
    link: 'https://github.com/rofiqulislamrimon/kodezen-cafe',
    linkLabel: 'View source',
    detail: 'The plugin includes admin modules for cafe content, taxonomy, product metadata, stock, orders, and customer roles. Frontend modules provide shortcodes, an AJAX order form, and order-list functionality. Its plugin header currently requires PHP 8.0 or newer.',
    type: 'WordPress plugin',
    featured: true,
  },
  {
    title: 'KZ Coffee',
    group: 'Personal Projects',
    desc: 'An early-stage repository in my personal GitHub workspace.',
    tags: ['GitHub', 'Project Repository'],
    detail: 'This repository is included in my project history. It is currently an early-stage repository, so no additional product capabilities are claimed.',
    type: 'Early-stage project',
  },
  {
    title: 'GitHub Profile README',
    group: 'Personal Projects',
    desc: 'The profile repository used to present my developer identity and selected GitHub activity.',
    tags: ['GitHub', 'Markdown', 'Developer Profile'],
    link: 'https://github.com/rofiqulislamrimon/rofiqulislamrimon',
    linkLabel: 'View profile repository',
    detail: 'A GitHub profile README repository rather than a standalone software product. It is included here as part of my public developer presence.',
    type: 'Developer profile',
  },
  {
    title: 'Zaplane Integration Collaboration',
    group: 'Collaborations',
    desc: 'Collaboration on the Zaplane integration codebase hosted under another developer account.',
    tags: ['WordPress', 'PHP', 'Integrations'],
    detail: 'I have worked with the Zaplane integration repository hosted under Tanjir-Hasan. It is listed as collaborative work, not as a repository I own.',
    type: 'Collaborative development',
  },
  {
    title: 'MarkText',
    group: 'Open Source',
    desc: 'An open-source Markdown editor from the marktext community, listed as software I use and reference.',
    tags: ['Open Source', 'Markdown', 'Desktop Software'],
    link: 'https://github.com/marktext/marktext',
    linkLabel: 'View project',
    detail: 'MarkText is an open-source Markdown editor maintained by the marktext community. It is listed here as software I use and reference, separately from my own products and Kodezen team projects.',
    type: 'Open-source project',
  },
];

const groups = ['Kodezen Projects', 'Personal Projects', 'Collaborations', 'Open Source'];

const integrations = [
  'WhatsApp', 'Telegram', 'Slack', 'WooCommerce', 'Zoom',
  'Google Meet', 'Trello', 'FluentCRM', 'StoreEngine', 'ProfilePress',
];

export default function Projects({ isPage = false }) {
  const [selected, setSelected] = useState(null);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);
  const Heading = isPage ? 'h1' : 'h2';
  const visibleProjects = isPage ? projects : projects.filter((project) => project.featured);

  function openProject(project, trigger) {
    triggerRef.current = trigger || document.activeElement;
    setSelected(project);
  }

  /* Modal accessibility: move focus in, trap Tab, close on Escape, lock the
     page scroll and mark the background inert until the dialog closes. */
  useEffect(() => {
    if (!selected) return undefined;

    const background = ['header', 'main', 'footer']
      .map((selector) => document.querySelector(selector))
      .filter(Boolean);
    background.forEach((element) => element.setAttribute('inert', ''));

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      modalRef.current?.querySelector('.case-modal-close')?.focus();
    }, 0);

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setSelected(null);
        return;
      }
      if (event.key !== 'Tab' || !modalRef.current) return;

      const focusables = modalRef.current.querySelectorAll(
        'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      const inside = modalRef.current.contains(active);

      if (event.shiftKey && (!inside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown, true);
      background.forEach((element) => element.removeAttribute('inert'));
      document.body.style.overflow = previousOverflow;
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [selected]);

  const renderProject = (project) => (
    <article key={project.title} className="project-card card project-motion-card" data-reveal data-tilt>
      <div className="project-card-top">
        <span className="project-type">{project.type}</span>
        <span className="project-type">{project.group}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="integration-list">
        {project.tags.map((tag) => <span key={tag} className="integration-chip">{tag}</span>)}
      </div>
      <div className="project-card-actions">
        <button type="button" className="text-action" onClick={(event) => openProject(project, event.currentTarget)}>Explore details <span aria-hidden="true">↗</span></button>
        {project.link ? (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-action">{project.linkLabel} <span aria-hidden="true">↗</span></a>
        ) : (
          <span className="text-action project-private-label">{project.private ? 'Private source' : 'Team / collaboration repository'}</span>
        )}
      </div>
    </article>
  );

  return (
    <section id="projects">
      <div className="container">
        <div className="section-head" data-reveal>
          <Heading>{isPage ? 'Projects and contributions.' : 'Selected projects.'}</Heading>
          <p>
            {isPage
              ? 'A broader record of my work across Kodezen products, independent projects, collaborations, and open-source software.'
              : 'Selected work across WordPress products, backend systems, Android development, and integration tooling.'}
          </p>
        </div>

        {isPage ? (
          <div className="project-groups">
            {groups.map((group) => {
              const groupProjects = visibleProjects.filter((project) => project.group === group);
              if (!groupProjects.length) return null;
              return (
                <section className="project-group" key={group} aria-label={group}>
                  <div className="project-group-heading">
                    <h2>{group}</h2>
                    <span>{groupProjects.length} {groupProjects.length === 1 ? 'project' : 'projects'}</span>
                  </div>
                  <div className="projects-grid">{groupProjects.map(renderProject)}</div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="projects-grid">{visibleProjects.map(renderProject)}</div>
        )}

        <div className="card integrations-card" data-reveal data-tilt>
          <div className="integration-heading"><span className="eyebrow">Connected ecosystem</span><h3>Platforms and integrations</h3></div>
          <div className="integration-list">
            {integrations.map((name) => <span key={name} className="integration-chip">{name}</span>)}
          </div>
          <a href="https://github.com/rofiqulislamrimon" target="_blank" rel="noopener noreferrer" className="text-action github-profile-link">Explore GitHub profile <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      {selected &&
        createPortal(
          <div
            className="case-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <section
              className="case-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              ref={modalRef}
            >
              <button type="button" className="case-modal-close" onClick={() => setSelected(null)} aria-label="Close project details">×</button>
              <span className="eyebrow">{selected.group} / {selected.type}</span>
              <h2 id="case-modal-title">{selected.title}</h2>
              <p>{selected.detail}</p>
              <div className="integration-list">{selected.tags.map((tag) => <span className="integration-chip" key={tag}>{tag}</span>)}</div>
              {selected.link ? (
                <a className="btn btn-solid" href={selected.link} target="_blank" rel="noopener noreferrer">{selected.linkLabel} ↗</a>
              ) : (
                <p className="project-private-note">{selected.private ? 'Source code is in a private repository.' : 'Repository access and visibility depend on the hosting account.'}</p>
              )}
            </section>
          </div>,
          document.body
        )}
    </section>
  );
}
