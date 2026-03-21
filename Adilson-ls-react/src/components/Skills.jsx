import { siteData } from '../data';

export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="max-width">
        <h2>Minhas Skills</h2>
        <div className="skills-list">
          {siteData.skills.map(skill => (
            <div key={skill.name} className="skill-item">
              <span>{skill.name}</span>
              <div className="bar">
                <div className="fill" style={{ width: skill.level }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
