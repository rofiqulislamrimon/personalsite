import NodeGraph from './NodeGraph';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow" data-reveal>Available for freelance & full-time work</p>
          <h1 className="hero-title" data-reveal>
            Building WordPress products <span>& connected automation systems.</span>
          </h1>
          <p className="hero-sub" data-reveal>
            I'm Rofiqul Islam Rimon — a WordPress and PHP developer based in Bangladesh.
            I build custom plugins, API integrations, workflow automation tools, and modern web interfaces with React.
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
        <div><h2>WordPress</h2><p>Plugin Development</p></div>
        <div><h2>PHP + React</h2><p>Full-stack Delivery</p></div>
        <div><h2>Zaplane</h2><p>Flagship Project</p></div>
      </div>
      <div className="hero-scroll-cue" aria-hidden="true"><span /> Scroll to explore</div>
    </section>
  );
}
