import React from 'react';
import { ShieldCheck, MessageSquare, TrendingUp, CheckCircle, ArrowRight, Award, Users, Clock } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-background-gradient"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="badge">
            <ShieldCheck size={16} />
            <span>Assessoria Contábil Especializada & Digital</span>
          </div>

          <h1 className="hero-title">
            Tranquilidade fiscal e <span className="highlight-text">economia tributária</span> para a sua empresa crescer
          </h1>

          <p className="hero-subtitle">
            A <strong>Waldo Ferreira Assessoria Contábil</strong> oferece soluções inteligentes para prestadores de serviços, comércio e pequenas empresas. Mantenha seu CNPJ 100% em dia com suporte direto e sem complicação.
          </p>

          {/* Quick bullets */}
          <div className="hero-features-list">
            <div className="feature-item">
              <CheckCircle className="icon-check" size={18} />
              <span>Redução Legal de Impostos (Simples/Lucro Presumido)</span>
            </div>
            <div className="feature-item">
              <CheckCircle className="icon-check" size={18} />
              <span>Atendimento Direto e Humanizado via WhatsApp</span>
            </div>
            <div className="feature-item">
              <CheckCircle className="icon-check" size={18} />
              <span>Abertura e Regularização de CNPJ ou Migração Simplificada</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="hero-cta-group">
            <a 
              href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Quero%20uma%20avalia%C3%A7%C3%A3o%20da%20contabilidade%20da%20minha%20empresa."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageSquare size={20} />
              Falar no WhatsApp Agora
            </a>
            
            <a href="#simulador" className="btn btn-primary">
              Simular Proposta
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Metrics bar */}
          <div className="hero-stats-grid">
            <div className="stat-card">
              <div className="stat-icon"><Award size={20} /></div>
              <div className="stat-info">
                <span className="stat-number">100%</span>
                <span className="stat-label">Conformidade Legal</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon"><Users size={20} /></div>
              <div className="stat-info">
                <span className="stat-number">Agilidade</span>
                <span className="stat-label">Respostas Rápidas</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon"><Clock size={20} /></div>
              <div className="stat-info">
                <span className="stat-number">Zero Burocracia</span>
                <span className="stat-label">Processos Digitais</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual Card */}
        <div className="hero-visual">
          <div className="visual-card-wrapper">
            <div className="visual-image-container">
              <img src="/hero-office.jpg" alt="Escritório Waldo Ferreira Assessoria Contábil" className="hero-img" />
              <div className="overlay-gradient"></div>
            </div>

            {/* Floating Trust Badge */}
            <div className="floating-badge badge-top">
              <TrendingUp size={22} className="badge-icon-gold" />
              <div>
                <strong>Economia Tributária</strong>
                <span>Planejamento Sob Medida</span>
              </div>
            </div>

            <div className="floating-badge badge-bottom">
              <ShieldCheck size={22} className="badge-icon-green" />
              <div>
                <strong>CNPJ Protegido</strong>
                <span>Contabilidade sem Segredos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
