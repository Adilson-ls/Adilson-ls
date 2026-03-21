import { siteData } from '../data';

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="max-width">
        <h2>Contate-me</h2>
        <div className="contact-grid">
          <div>
            <p>Se você quiser saber mais sobre meu trabalho, envie uma mensagem. Vou adorar responder.</p>
            <ul>
              <li><strong>Nome:</strong> {siteData.name}</li>
              <li><strong>Local:</strong> Camboriú, SC</li>
              <li><strong>Email:</strong> adilsonl677@gmail.com</li>
            </ul>
          </div>
          <a className="primary-btn" href="mailto:adilsonl677@gmail.com">
            Enviar Email
          </a>
        </div>
      </div>
    </section>
  );
}
