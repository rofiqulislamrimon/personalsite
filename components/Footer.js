import socials from './socials';
import SocialIcon from './SocialIcon';

const footerLinks = [
  { label: 'Home', href: '/#top' },
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="/#top" aria-label="Rofiqul Islam Rimon — back to top">
              Rofiqul Islam Rimon<span>.</span>
            </a>
            <p>WordPress Plugin Developer · PHP Engineer</p>
            <p className="footer-location">Based in Bangladesh · Available worldwide</p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <span className="footer-heading">Explore</span>
            <div className="footer-nav-links">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>{link.label}</a>
              ))}
            </div>
          </nav>

          <div className="footer-connect">
            <span className="footer-heading">Connect</span>
            <p>Have a project or collaboration in mind?</p>
            <a className="footer-contact-link" href="mailto:mdrofiqulislam01516@gmail.com">
              Let's talk <span aria-hidden="true">↗</span>
            </a>
            <div className="footer-socials" aria-label="Social profiles">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Rofiqul Islam Rimon. All rights reserved.</span>
          <a href="/#top" className="footer-back-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
