import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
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
          <a href="#inicio" className="nav-link">Início</a>
          <a href="#diferenciais" className="nav-link">Pontos Fortes</a>
          <a href="#servicos" className="nav-link">Serviços</a>
          <a href="#simulador" className="nav-link nav-highlight">Simulador</a>
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#contato" className="nav-link">Contato</a>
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
            <a href="#inicio" onClick={closeMenu}>Início <ChevronRight size={16} /></a>
            <a href="#diferenciais" onClick={closeMenu}>Pontos Fortes <ChevronRight size={16} /></a>
            <a href="#servicos" onClick={closeMenu}>Serviços Contábeis <ChevronRight size={16} /></a>
            <a href="#simulador" onClick={closeMenu}>Simulador de Orçamento <ChevronRight size={16} /></a>
            <a href="#sobre" onClick={closeMenu}>Sobre o Escritório <ChevronRight size={16} /></a>
            <a href="#depoimentos" onClick={closeMenu}>Depoimentos <ChevronRight size={16} /></a>
            <a href="#faq" onClick={closeMenu}>Dúvidas Frequentes <ChevronRight size={16} /></a>
            <a href="#contato" onClick={closeMenu}>Falar com Contador <ChevronRight size={16} /></a>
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
