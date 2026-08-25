import { personalInfo } from './data';
import { navItems } from './routeConfig';
import RouteLink from './RouteLink';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p>&copy; 2026 {personalInfo.name}</p>
          <p>{personalInfo.role}</p>
        </div>
        <div className="footer-links">
          {navItems.map((item) => (
            <RouteLink key={item.id} to={item.path}>
              {item.label}
            </RouteLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
