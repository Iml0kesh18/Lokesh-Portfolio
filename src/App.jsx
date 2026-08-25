import Navbar from './Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Footer from './Footer';
import ThreeBackground from './ThreeBackground';
import ScrollProgress from './ScrollProgress';
import CustomCursor from './CustomCursor';
import RouteLink from './RouteLink';
import usePathname from './usePathname';
import { useReveal } from './useReveal';

const routeViews = {
  '/': Hero,
  '/about': About,
  '/projects': Projects,
  '/skills': Skills,
  '/education': Education,
  '/certifications': Certifications,
  '/contact': Contact,
};

function NotFound() {
  return (
    <section className="section route-page not-found-page">
      <div className="container route-empty glass-card reveal visible">
        <span className="section-tag">404 / Signal Lost</span>
        <h1>That page drifted beyond the orbit.</h1>
        <p>Use the navigation to return to the portfolio and explore the available routes.</p>
        <RouteLink to="/" className="btn btn-primary">Return Home</RouteLink>
      </div>
    </section>
  );
}

function RoutedView({ pathname }) {
  const Page = routeViews[pathname] || NotFound;
  return (
    <main key={pathname} className="route-view">
      <Page />
    </main>
  );
}

export default function App() {
  const pathname = usePathname();
  const hostRef = useReveal(pathname);

  return (
    <div ref={hostRef} className="app-shell">
      <ScrollProgress />
      <ThreeBackground />
      <CustomCursor />
      <Navbar pathname={pathname} />
      <RoutedView pathname={pathname} />
      <Footer />
    </div>
  );
}
