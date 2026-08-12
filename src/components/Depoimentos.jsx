import React from 'react';
import { Star, Quote, Building, UserCheck } from 'lucide-react';
import './Depoimentos.css';

export default function Depoimentos() {
  const depoimentos = [
    {
      nome: "Carlos Eduardo Santos",
      cargo: "CEO & Fundador",
      empresa: "Tech Solutions IT",
      segmento: "Prestação de Serviços em Tecnologia",
      texto: "A Waldo Ferreira Assessoria reorganizou todo o nosso planejamento tributário. Reduzimos quase 30% da nossa carga tributária mensal de forma 100% legal no Simples Nacional. Atendimento rápido e impecável!",
      rating: 5
    },
    {
      nome: "Dra. Juliana Mendes",
      cargo: "Médica & Sócia",
      empresa: "Clínica Saúde & Vida",
      segmento: "Saúde & Consultório",
      texto: "Migrei minha contabilidade para a Waldo Ferreira e foi a melhor decisão. O atendimento via WhatsApp responde na hora e nunca mais me preocupei com burocracia ou datas de impostos.",
      rating: 5
    },
    {
      nome: "Roberto Lima",
      cargo: "Proprietário",
      empresa: "Empório & Distribuidora Lima",
      segmento: "Comércio Varejista",
      texto: "Parceria forte e transparente! O suporte na folha de pagamento e a orientação sobre notas fiscais facilitaram demais a gestão do meu comércio.",
      rating: 5
    }
  ];

  return (
    <section id="depoimentos" className="section depoimentos-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">Prova Social & Confiança</div>
          <h2 className="section-title">O que nossos clientes dizem</h2>
          <p className="section-subtitle">
            Histórias reais de empresários que simplificaram a contabilidade e aceleraram seus negócios com nossa assessoria.
          </p>
        </div>

        <div className="depoimentos-grid">
          {depoimentos.map((dep, index) => (
            <div key={index} className="glass-card depoimento-card">
              <div className="quote-icon"><Quote size={32} /></div>
              
              <div className="stars-row">
                {[...Array(dep.rating)].map((_, i) => (
                  <Star key={i} size={16} className="star-filled" />
                ))}
              </div>

              <p className="depoimento-texto">"{dep.texto}"</p>

              <div className="depoimento-author">
                <div className="author-avatar">
                  <UserCheck size={22} />
                </div>
                <div className="author-info">
                  <h4 className="author-nome">{dep.nome}</h4>
                  <span className="author-cargo">{dep.cargo} • <strong>{dep.empresa}</strong></span>
                  <span className="author-segmento">{dep.segmento}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
