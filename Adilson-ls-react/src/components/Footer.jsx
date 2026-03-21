import { siteData } from '../data';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>
        <a href="https://www.linkedin.com/in/adilson-de-lima-santos-16867b144" target="_blank" rel="noreferrer">
          LinkedIn
        </a> •
        <a href="https://github.com/Adilson-ls" target="_blank" rel="noreferrer">
          GitHub
        </a> •
        <a href="https://www.instagram.com/adilsonlima_s/" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </p>
      <p>© {year} {siteData.name}. Todos os direitos reservados.</p>
    </footer>
  );
}
