import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner max-width">
        <a href="#home" className="brand">Adilson LS</a>
        <button className="menu-btn" onClick={() => setIsOpen(v => !v)} aria-label="Menu">
          ☰
        </button>
        <nav className={isOpen ? 'menu active' : 'menu'}>
          <a href="#home" onClick={handleNavClick}>Home</a>
          <a href="#about" onClick={handleNavClick}>Sobre</a>
          <a href="#services" onClick={handleNavClick}>Serviços</a>
          <a href="#skills" onClick={handleNavClick}>Skills</a>
          <a href="#projects" onClick={handleNavClick}>Projetos</a>
          <a href="#contact" onClick={handleNavClick}>Contato</a>
        </nav>
      </div>
    </header>
  );
}
