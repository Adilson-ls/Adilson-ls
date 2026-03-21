import { siteData } from '../data';

export function About() {
  return (
    <section className="about" id="about">
      <div className="max-width">
        <h2>Sobre mim</h2>
        <div className="about-grid">
          <img src={siteData.about.photo} alt="Foto de perfil de Adilson" />
          <div className="about-text">
            <p>{siteData.about.text}</p>
            <a href="https://adilsonl677.github.io/" target="_blank" rel="noreferrer">
              Ver portfólio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
