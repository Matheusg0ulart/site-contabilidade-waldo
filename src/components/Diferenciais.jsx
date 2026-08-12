import React from 'react';
import { UserCheck, DollarSign, Zap, Smartphone, PieChart, ShieldAlert } from 'lucide-react';
import './Diferenciais.css';

export default function Diferenciais() {
  const pontosFortes = [
    {
      icon: <UserCheck size={28} />,
      title: "Atendimento Direto & Humanizado",
      description: "Você fala diretamente com quem resolve. Nada de filas de chamados ou atendimento impessoal de robôs.",
      highlight: "Resposta Rápida via WhatsApp"
    },
    {
      icon: <DollarSign size={28} />,
      title: "Foco em Economia Tributária",
      description: "Analisamos seu faturamento e atividades para aplicar o enquadramento fiscal que paga o menor imposto dentro da lei.",
      highlight: "Redução Legal de Custos"
    },
    {
      icon: <Zap size={28} />,
      title: "Agilidade & Pontualidade",
      description: "Guias de impostos, declarações e relatórios entregues com antecedência para você planejar seu caixa sem surpresas.",
      highlight: "Zero Multas por Atraso"
    },
    {
      icon: <Smartphone size={28} />,
      title: "Praticidade 100% Digital",
      description: "Envie notas e comprovantes direto pelo celular. Processos sem papelada inútil, 100% seguro na nuvem.",
      highlight: "Acesso no Celular"
    },
    {
      icon: <PieChart size={28} />,
      title: "Relatórios Claros para o Gestor",
      description: "Relatórios e balancetes contábeis explicados em linguagem simples para ajudar no crescimento do seu negócio.",
      highlight: "Visão Financeira Clara"
    },
    {
      icon: <ShieldAlert size={28} />,
      title: "Segurança & Conformidade Legal",
      description: "Blinde sua empresa contra fiscalizações e pendências com a Receita Federal, Estadual e Prefeitura.",
      highlight: "CNPJ 100% Regular"
    }
  ];

  return (
    <section id="diferenciais" className="section diferenciais-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">Pontos Fortes & Diferenciais</div>
          <h2 className="section-title">Por que escolher a Waldo Ferreira Assessoria?</h2>
          <p className="section-subtitle">
            Combinações de experiência, tecnologia e relacionamento próximo para fazer a contabilidade trabalhar a favor do seu lucro.
          </p>
        </div>

        <div className="diferenciais-grid">
          {pontosFortes.map((ponto, index) => (
            <div key={index} className="glass-card diferencial-card">
              <div className="diferencial-header">
                <div className="diferencial-icon-box">
                  {ponto.icon}
                </div>
                <span className="diferencial-tag">{ponto.highlight}</span>
              </div>
              <h3 className="diferencial-title">{ponto.title}</h3>
              <p className="diferencial-desc">{ponto.description}</p>
            </div>
          ))}
        </div>

        {/* Skeleton Note banner for customization */}
        <div className="diferenciais-banner">
          <div className="banner-content">
            <h4>Deseja adicionar algum diferencial específico do seu escritório?</h4>
            <p>Este esqueleto está preparado para receber os dados exatos do seu modelo de atendimento contábil.</p>
          </div>
          <a 
            href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo%2C%20gostaria%20de%20tirar%20uma%20d%C3%BAvida%20sobre%20os%20diferenciais." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-whatsapp"
          >
            Conversar com Contador
          </a>
        </div>
      </div>
    </section>
  );
}
