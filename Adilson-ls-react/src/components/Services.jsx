import { siteData } from '../data';

export function Services() {
  return (
    <section className="services" id="services">
      <div className="max-width">
        <h2>Meus Serviços</h2>
        <div className="cards">
          {siteData.services.map(service => (
            <article key={service.title} className="card">
              <span className="icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
