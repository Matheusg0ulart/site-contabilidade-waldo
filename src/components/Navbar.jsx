import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // ScrollSpy logic
      const sections = ['inicio', 'diferenciais', 'servicos', 'simulador', 'sobre', 'depoimentos', 'faq', 'contato'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#inicio" className="navbar-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <ShieldCheck size={26} />
          </div>
          <div className="logo-text">
            <span className="brand-name">WALDO FERREIRA</span>
            <span className="brand-sub">ASSESSORIA CONTÁBIL</span>
          </div>
        </a>

        {/* Desktop Nav Links - Clean & Organized */}
        <nav className="nav-menu-desktop">
          <a href="#inicio" className={`nav-link ${activeSection === 'inicio' ? 'active' : ''}`}>Início</a>
          <a href="#diferenciais" className={`nav-link ${activeSection === 'diferenciais' ? 'active' : ''}`}>Pontos Fortes</a>
          <a href="#servicos" className={`nav-link ${activeSection === 'servicos' ? 'active' : ''}`}>Serviços</a>
          <a href="#simulador" className={`nav-link nav-highlight ${activeSection === 'simulador' ? 'active' : ''}`}>Simulador</a>
          <a href="#sobre" className={`nav-link ${activeSection === 'sobre' ? 'active' : ''}`}>Sobre</a>
          <a href="#contato" className={`nav-link ${activeSection === 'contato' ? 'active' : ''}`}>Contato</a>
        </nav>

        {/* Action Button */}
        <div className="navbar-actions">
          <a 
            href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20minha%20empresa." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-whatsapp nav-cta"
          >
            <MessageSquare size={18} />
            <span>Falar no WhatsApp</span>
          </a>

          {/* Hamburger Mobile Toggle */}
          <button 
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-overlay" onClick={closeMenu}></div>
        <div className="drawer-content">
          <div className="drawer-header">
            <div className="logo-text">
              <span className="brand-name">WALDO FERREIRA</span>
              <span className="brand-sub">ASSESSORIA CONTÁBIL</span>
            </div>
            <button className="close-btn" onClick={closeMenu}>
              <X size={24} />
            </button>
          </div>

          <nav className="drawer-nav">
            <a href="#inicio" className={activeSection === 'inicio' ? 'active' : ''} onClick={closeMenu}>Início <ChevronRight size={16} /></a>
            <a href="#diferenciais" className={activeSection === 'diferenciais' ? 'active' : ''} onClick={closeMenu}>Pontos Fortes <ChevronRight size={16} /></a>
            <a href="#servicos" className={activeSection === 'servicos' ? 'active' : ''} onClick={closeMenu}>Serviços Contábeis <ChevronRight size={16} /></a>
            <a href="#simulador" className={activeSection === 'simulador' ? 'active' : ''} onClick={closeMenu}>Simulador de Orçamento <ChevronRight size={16} /></a>
            <a href="#sobre" className={activeSection === 'sobre' ? 'active' : ''} onClick={closeMenu}>Sobre o Escritório <ChevronRight size={16} /></a>
            <a href="#depoimentos" className={activeSection === 'depoimentos' ? 'active' : ''} onClick={closeMenu}>Depoimentos <ChevronRight size={16} /></a>
            <a href="#faq" className={activeSection === 'faq' ? 'active' : ''} onClick={closeMenu}>Dúvidas Frequentes <ChevronRight size={16} /></a>
            <a href="#contato" className={activeSection === 'contato' ? 'active' : ''} onClick={closeMenu}>Falar com Contador <ChevronRight size={16} /></a>
          </nav>

          <div className="drawer-footer">
            <a 
              href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20o%20contador." 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-full"
            >
              <MessageSquare size={20} />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

