import NodeGraph from './NodeGraph';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow" data-reveal>Available for freelance & full-time work</p>
          <h1 className="hero-title" data-reveal>
            Building smart integrations <span>& powerful WordPress solutions.</span>
          </h1>
          <p className="hero-sub" data-reveal>
            I'm Rofiqul Islam Rimon — a backend-first developer based in Bangladesh.
            I design scalable WordPress plugins, Zaplane integrations, workflow automation, and clean PHP backend architectures end-to-end.
          </p>
          <div className="hero-actions" data-reveal>
            <a href="/#projects" className="btn btn-solid magnetic-link">
              View Projects <span aria-hidden="true">↗</span>
            </a>
            <a href="/#contact" className="btn magnetic-link">
              Get In Touch
            </a>
          </div>
          <div className="hero-meta" data-reveal>
            <span className="availability-dot" />
            <span>WordPress · PHP · React · API Engineering</span>
          </div>
        </div>
        <div className="hero-visual" data-reveal>
          <NodeGraph />
        </div>
      </div>

      <div className="container hero-stats" data-reveal>
        <div><h4>15+</h4><p>Integrations Built</p></div>
        <div><h4>4</h4><p>Core Disciplines</p></div>
        <div><h4>Zaplane</h4><p>Flagship Project</p></div>
      </div>
      <div className="hero-scroll-cue" aria-hidden="true"><span /> Scroll to explore</div>
    </section>
  );
}
