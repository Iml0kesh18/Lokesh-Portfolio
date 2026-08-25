import { useEffect, useState } from 'react';
import { personalInfo } from './data';
import { getRouteId, navItems } from './routeConfig';
import RouteLink from './RouteLink';

export default function Navbar({ pathname = window.location.pathname }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = getRouteId(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <RouteLink to="/" className="brand" aria-label="Lokesh Patil home">
          {personalInfo.name.split(' ')[0]}<span>{personalInfo.name.split(' ')[1]}</span>
        </RouteLink>
        <nav className={`navbar ${open ? 'active' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <RouteLink
              key={item.id}
              to={item.path}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              aria-current={active === item.id ? 'page' : undefined}
            >
              {item.label}
            </RouteLink>
          ))}
        </nav>
        <button
          className={`menu-toggle ${open ? 'open' : ''}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
