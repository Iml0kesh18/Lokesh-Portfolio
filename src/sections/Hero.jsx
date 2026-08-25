import { personalInfo } from '../data';
import TypingText from '../TypingText';
import RouteLink from '../RouteLink';

export default function Hero() {
  return (
    <section className="section hero" id="home">
      <div className="container hero-grid">
        <div className="hero-left reveal">
          <div className="profile-stage">
            <div className="hero-glow" />
            <div className="profile-3d profile-float">
              <img src={personalInfo.profileImage} alt="Lokesh Patil" />
              <div className="profile-ring-3d">
                <div className="ring-dot" />
              </div>
              <div className="profile-ring-3d ring-2">
                <div className="ring-dot" />
              </div>
              <div className="profile-ring-3d ring-3">
                <div className="ring-dot" />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-right reveal">
          <p className="eyebrow">Hello, I'm</p>
          <h1>
            Lokesh <span className="gradient-text">Patil</span>
          </h1>
          <p className="hero-role">{personalInfo.role}</p>
          <p className="hero-description josefin-text">{personalInfo.heroDescription}</p>
          <div className="typing-banner">
            <span className="typing-text">
              <TypingText phrases={personalInfo.typingPhrases} />
            </span>
          </div>
          <div className="hero-actions">
            <RouteLink to="/contact" className="btn btn-primary">Contact Me</RouteLink>
            <a href={personalInfo.resume} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Download Resume
            </a>
          </div>
          <div className="social-links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">Email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
