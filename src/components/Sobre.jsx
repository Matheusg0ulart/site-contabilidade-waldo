import React from 'react';
import { Award, ShieldCheck, CheckCircle2, HeartHandshake, FileCheck2 } from 'lucide-react';
import './Sobre.css';

export default function Sobre() {
  return (
    <section id="sobre" className="section sobre-section">
      <div className="container sobre-container">
        {/* Left column: Image & Accreditation */}
        <div className="sobre-visual">
          <div className="portrait-wrapper">
            <img src="/waldo-portrait.jpg" alt="Waldo Ferreira - Contador Responsável" className="portrait-img" />
            
            <div className="crc-badge">
              <ShieldCheck size={20} className="crc-icon" />
              <div>
                <strong>CRC Ativo & Regularizado</strong>
                <span>Conselho Regional de Contabilidade</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Copy */}
        <div className="sobre-content">
          <div className="badge">Sobre o Contador & Escritório</div>
          <h2 className="section-title">Parceria Estratégica para o Sucesso do Seu Negócio</h2>
          
          <p className="sobre-lead">
            A <strong>Waldo Ferreira Assessoria Contábil</strong> nasceu com o objetivo claro de descomplicar a contabilidade para empresários e profissionais liberais.
          </p>

          <p className="sobre-text">
            Acreditamos que a contabilidade não deve ser uma fonte de dor de cabeça ou apenas uma geradora de guias de impostos. Nosso compromisso é atuar como parceiros estratégicos do seu crescimento, garantindo segurança fiscal, redução legal de tributos e suporte humanizado rápido.
          </p>

          {/* Pillars */}
          <div className="pillars-grid">
            <div className="pillar-item">
              <div className="pillar-icon"><HeartHandshake size={20} /></div>
              <div>
                <h4>Relacionamento Próximo</h4>
                <p>Atendimento humanizado diretamente com o especialista responsável.</p>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon"><FileCheck2 size={20} /></div>
              <div>
                <h4>Transparência Absoluta</h4>
                <p>Sem letras miúdas ou custos escondidos na sua mensalidade.</p>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon"><Award size={20} /></div>
              <div>
                <h4>Excelência Técnica</h4>
                <p>Atualização constante com as mudanças na legislação tributária brasileira.</p>
              </div>
            </div>
          </div>

          <div className="sobre-action">
            <a 
              href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Gostaria%20de%20agendar%20uma%20conversa%20sobre%20a%20minha%20empresa." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              Falar Diretamente com Waldo Ferreira
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
