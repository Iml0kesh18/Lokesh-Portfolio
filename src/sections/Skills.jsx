import { useEffect, useRef, useState } from 'react';
import { skillGroups } from '../data';
import TiltCard from '../TiltCard';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('languages');
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeGroup = skillGroups.find((g) => g.id === activeTab);

  return (
    <section className="section skills" id="skills">
      <div className="container section-header reveal">
        <span className="section-tag">Skills</span>
        <h2>Technical Skills</h2>
        <p>Modern skill categories with interactive progress indicators and smooth switch animations.</p>
      </div>
      <div className="container skills-panel reveal" ref={containerRef}>
        <div className="skills-tabs">
          {skillGroups.map((group) => (
            <button
              key={group.id}
              className={`skill-tab ${activeTab === group.id ? 'active' : ''}`}
              onClick={() => setActiveTab(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>
        <div className={`skills-panel-item active ${visible ? 'visible' : ''}`}>
          {activeGroup &&
            activeGroup.skills.map((skill) => (
              <TiltCard key={`${activeTab}-${skill.name}`} className="glass-card skill-card" maxTilt={6}>
                <div className="skill-head">
                  <h4>{skill.name}</h4>
                  <span>{skill.progress}%</span>
                </div>
                <div className="skill-bar-track">
                  <div
                    className="skill-bar-fill"
                    style={{ '--fill': `${skill.progress}%` }}
                  />
                </div>
                <p>{skill.description}</p>
              </TiltCard>
            ))}
        </div>
      </div>
    </section>
  );
}
