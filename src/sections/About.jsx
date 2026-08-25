import { aboutCards, stats } from '../data';
import TiltCard from '../TiltCard';

const icons = ['A', 'P', 'T'];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container section-header reveal">
        <span className="section-tag">About Me</span>
        <h2>About Me</h2>
        <p className="josefin-text">
          I'm a Computer Engineering graduate with a practical interest in creating web applications
          that are clean, responsive, and built for real users. I work with Java, Spring Boot, React,
          and MySQL to turn ideas into working products.
        </p>
      </div>
      <div className="container about-grid">
        <div className="about-cards">
          {aboutCards.map((card, i) => (
            <div key={card.title} className="flip-card reveal">
              <TiltCard className="glass-card flip-inner">
                <div className="flip-front">
                  <div className="flip-icon">{icons[i]}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <span className="flip-hint">Hover to flip</span>
                </div>
                <div className="flip-back">
                  <div className="flip-icon">{icons[i]}</div>
                  <h3>{card.title}</h3>
                  <p className="josefin-text">{card.text}</p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <TiltCard key={stat.label} className="glass-card stat-card reveal" maxTilt={8}>
              <h4>{stat.value}</h4>
              <p>{stat.label}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
