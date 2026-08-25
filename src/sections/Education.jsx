import { education } from '../data';
import TiltCard from '../TiltCard';

export default function Education() {
  return (
    <section className="section education" id="education">
      <div className="container section-header reveal">
        <span className="section-tag">Education</span>
        <h2>Academic Journey</h2>
        <p>A progressive timeline of learning and achievements through academic excellence.</p>
      </div>
      <div className="container timeline">
        {education.map((item) => (
          <TiltCard key={item.year} className="glass-card timeline-item reveal" maxTilt={6}>
            <div className="timeline-dot" />
            <span className="timeline-year">{item.year}</span>
            <h3>{item.title}</h3>
            <p className="sub">{item.subtitle}</p>
            <p className="detail josefin-text">{item.detail}</p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
