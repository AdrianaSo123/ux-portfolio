import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav" aria-label="Main navigation">
          <div className="brand-block">
            <div className="brand-mark" aria-hidden="true">
              N
            </div>
            <div>
              <div className="brand-name">Naomi Ncube</div>
              <div className="brand-role">UX/UI DESIGNER</div>
            </div>
          </div>

          <div className="nav-links">
            <Link href="/about">About Me</Link>
            <Link href="/work">Work</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="nav-social">
            <a href="https://www.linkedin.com/in/example" aria-label="LinkedIn profile">
              in
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
