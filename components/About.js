import Image from 'next/image';

export default function About({ isPage = false }) {
  const Heading = isPage ? 'h1' : 'h2';

  return (
    <section id="about">
      <div className="container">
        <div className="split-layout about-layout">
          <div className="about-copy" data-reveal>
            <div className="section-head" style={{ marginBottom: '32px' }}>
              <Heading>A backend-focused developer â€” building useful products and reliable integrations.</Heading>
            </div>
            <div className="about-body" style={{ fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
              <p style={{ marginBottom: '16px' }}>
                I'm Rofiqul Islam Rimon â€” a WordPress Plugin Developer and PHP Backend Engineer based in Jhenaidah, Bangladesh, working with Kodezen.
              </p>
              <p style={{ marginBottom: '16px' }}>
                My work includes Kodezen products such as Zaplane, StoreEngine, GameEngine, Easy Content Manager, ZenReset, and related extensions and developer tools. I contribute to WordPress plugin development, backend features, integrations, and product tooling across this ecosystem.
              </p>
              <p>
                Alongside team projects, I build independent software including Android applications with Kotlin, WordPress plugins, and developer tools. I also take part in collaborative and open-source work. The projects page separates these categories so team contributions are not confused with personal ownership.
              </p>
            </div>
          </div>

          <div className="about-profile-column" data-reveal>
            <div className="about-portrait">
              <div className="about-portrait-frame">
                <Image
                  src="/images/rofiqulislamrimon-about-original.webp"
                  alt="Portrait of Rofiqul Islam Rimon"
                  width={780}
                  height={1035}
                  priority={isPage}
                  sizes="(max-width: 720px) 85vw, (max-width: 1100px) 42vw, 420px"
                  className="about-portrait-image"
                />
              </div>
              <div className="about-portrait-caption">
                <span className="availability-dot" aria-hidden="true" />
                <span>Rofiqul Islam Rimon</span>
                <span className="about-caption-divider">/</span>
                <span>Developer</span>
              </div>
            </div>

            <div className="about-stats about-stats-profile">
              <div className="stat-block"><div className="stat-label">Based In</div><div className="stat-value">Jhenaidah, Bangladesh</div></div>
              <div className="stat-block"><div className="stat-label">Professional Focus</div><div className="stat-value">WordPress + PHP Development</div></div>
              <div className="stat-block"><div className="stat-label">Project Portfolio</div><div className="stat-value">20 Listed Repositories</div></div>
              <div className="stat-block"><div className="stat-label">Team Work</div><div className="stat-value">11 Kodezen Repositories</div></div>
              <div className="stat-block"><div className="stat-label">Additional Focus</div><div className="stat-value">Android + Developer Tooling</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



