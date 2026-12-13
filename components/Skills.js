export default function Skills({ isPage = false }) {
  const Heading = isPage ? 'h1' : 'h2';
  // On the standalone /skills/ page the section title is the h1, so the
  // group titles must be h2 instead of h3 to keep the outline sequential.
  const GroupHeading = isPage ? 'h2' : 'h3';
  const groups = [
    {
      label: 'Languages & Core',
      items: [
        { name: 'PHP', desc: 'Backend' },
        { name: 'JavaScript', desc: 'ES6+' },
        { name: 'Kotlin', desc: 'Android' },
        { name: 'SQL / MySQL', desc: 'Database' },
        { name: 'HTML5 / CSS3', desc: 'Web' },
      ],
    },
    {
      label: 'WordPress & Backend',
      items: [
        { name: 'Plugin Architecture', desc: 'OOP PHP' },
        { name: 'WordPress APIs', desc: 'Hooks / REST' },
        { name: 'WooCommerce', desc: 'Extensions' },
        { name: 'WPCS', desc: 'Code quality' },
        { name: 'OAuth2 / Webhooks', desc: 'Integrations' },
      ],
    },
    {
      label: 'Android & Voice Systems',
      items: [
        { name: 'Jetpack Compose', desc: 'Android UI' },
        { name: 'Vosk / Whisper', desc: 'Speech recognition' },
        { name: 'Accessibility APIs', desc: 'Device control' },
        { name: 'Command Parsing', desc: 'Bangla / English' },
      ],
    },
    {
      label: 'Automation & Tooling',
      items: [
        { name: 'React', desc: 'Frontend' },
        { name: 'Playwright', desc: 'E2E testing' },
        { name: 'WP-CLI / Composer', desc: 'Developer tools' },
        { name: 'Git / GitHub', desc: 'Version control' },
        { name: 'GitHub Actions', desc: 'CI workflows' },
      ],
    },
  ];

  return (
    <section id="skills">
      <div className="container">
        <div className="section-head" data-reveal>
          <Heading>The backend stack.</Heading>
          <p>Technologies and development tools used across WordPress, Android, and automation projects.</p>
        </div>
        <div className="split-layout">
          {groups.map((group) => (
            <div key={group.label} data-reveal>
              <GroupHeading style={{ fontSize: '1.2rem', marginBottom: '24px', color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>{group.label}</GroupHeading>
              <ul style={{ listStyle: 'none' }}>
                {group.items.map((item) => (
                  <li key={item.name} className="skill-row">
                    <span style={{ fontWeight: 500 }}>{item.name}</span>
                    <span className="skill-description">{item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
