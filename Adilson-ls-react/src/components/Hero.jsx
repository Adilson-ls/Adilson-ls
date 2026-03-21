import { siteData } from '../data';

export function Hero() {
  return (
    <section className="home" id="home">
      <div className="max-width">
        <h1>Olá, meu nome é {siteData.name}</h1>
        <p>{siteData.title}</p>
        <a 
          className="primary-btn" 
          href="https://wa.me/55479965498806" 
          target="_blank" 
          rel="noreferrer"
        >
          Me encontre
        </a>
      </div>
    </section>
  );
}
