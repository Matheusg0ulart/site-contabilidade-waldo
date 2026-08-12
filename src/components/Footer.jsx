import React from 'react';
import { ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="navbar-logo">
              <div className="logo-icon">
                <ShieldCheck size={26} />
              </div>
              <div className="logo-text">
                <span className="brand-name">WALDO FERREIRA</span>
                <span className="brand-sub">ASSESSORIA CONTÁBIL</span>
              </div>
            </div>
            <p className="footer-desc">
              Soluções contábeis inteligentes, abertura de empresas, planejamento tributário e gestão de folha de pagamento para acelerar seu negócio.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-column">
              <h4>Navegação</h4>
              <a href="#inicio">Início</a>
              <a href="#diferenciais">Pontos Fortes</a>
              <a href="#servicos">Serviços</a>
              <a href="#simulador">Simulador</a>
            </div>

            <div className="footer-column">
              <h4>Empresa</h4>
              <a href="#sobre">Sobre o Contador</a>
              <a href="#depoimentos">Depoimentos</a>
              <a href="#faq">Perguntas Frequentes</a>
              <a href="#contato">Fale Conosco</a>
            </div>

            <div className="footer-column">
              <h4>Regimes Atendidos</h4>
              <span>Simples Nacional</span>
              <span>Lucro Presumido</span>
              <span>MEI & SLU</span>
              <span>Lucro Real</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            <p>© {new Date().getFullYear()} Waldo Ferreira Assessoria Contábil. Todos os direitos reservados.</p>
          </div>

          <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Voltar ao topo">
            <span>Voltar ao topo</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
