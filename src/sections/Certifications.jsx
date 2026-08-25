import { certifications } from '../data';
import TiltCard from '../TiltCard';

export default function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <div className="container section-header reveal">
        <span className="section-tag">Certifications</span>
        <h2>Verified Credentials</h2>
        <p>Professional certificates from trusted providers with hands-on learning practice.</p>
      </div>
      <div className="container certifications-grid">
        {certifications.map((cert) => (
          <TiltCard key={cert.title} className="glass-card certificate-card reveal" maxTilt={8}>
            <div className="certificate-icon">{cert.icon}</div>
            <h3>{cert.title}</h3>
            <p>{cert.description}</p>
            <div>
              <a
                href={cert.link}
                target={cert.link.startsWith('http') || cert.link.endsWith('.pdf') ? '_blank' : undefined}
                rel="noreferrer"
                className="btn btn-outline"
              >
                View Certificate
              </a>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
