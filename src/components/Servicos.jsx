import React, { useState } from 'react';
import { Building2, FileText, Users2, Calculator, ShieldCheck, TrendingUp, Check, ArrowRight } from 'lucide-react';
import './Servicos.css';

export default function Servicos() {
  const [activeTab, setActiveTab] = useState('todos');

  const servicos = [
    {
      id: 'abertura',
      category: 'abertura',
      icon: <Building2 size={26} />,
      title: "Abertura & Alteração de CNPJ",
      description: "Planejamento inicial para abrir sua empresa sem complicação ou realizar alterações contratuais e de endereço.",
      features: [
        "Abertura rápida e descomplicada",
        "Escolha da melhor natureza jurídica (SLU, LTDA, MEI)",
        "Obtenção de Alvarás e Inscrição Municipal/Estadual",
        "Migração simplificada de contador"
      ]
    },
    {
      id: 'fiscal',
      category: 'fiscal',
      icon: <FileText size={26} />,
      title: "Assessoria Fiscal & Tributária",
      description: "Cálculo e emissão de impostos em dia, alinhado às regras da Receita Federal e secretarias de fazenda.",
      features: [
        "Apuração de impostos (DAS, PIS, COFINS, ISS)",
        "Entrega de obrigações acessórias (DEFIS, SPED)",
        "Emissão e orientação sobre Notas Fiscais",
        "Monitoramento constante de pendências fiscais"
      ]
    },
    {
      id: 'folha',
      category: 'departamento-pessoal',
      icon: <Users2 size={26} />,
      title: "Folha de Pagamento & RH",
      description: "Gestão completa da rotina trabalhista dos seus colaboradores com foco na prevenção de passivos trabalhistas.",
      features: [
        "Elaboração da folha de pagamento e pro-labore",
        "Admissões, rescisões e férias de funcionários",
        "Transmissão do eSocial, FGTS e INSS",
        "Cumprimento de convenções coletivas da categoria"
      ]
    },
    {
      id: 'planejamento',
      category: 'fiscal',
      icon: <Calculator size={26} />,
      title: "Planejamento Tributário",
      description: "Análise contínua para enquadrar sua empresa no regime que paga o menor imposto dentro da legalidade.",
      features: [
        "Estudo entre Simples Nacional e Lucro Presumido",
        "Análise do Fator R para prestadores de serviços",
        "Recuperação de impostos pagos indevidamente",
        "Reorganização societária inteligente"
      ]
    },
    {
      id: 'irpf',
      category: 'abertura',
      icon: <ShieldCheck size={26} />,
      title: "Imposto de Renda (IRPF & IRPJ)",
      description: "Declaração segura de imposto de renda para sócios, diretores e pessoas físicas, evitando malha fina.",
      features: [
        "Declaração anual do IRPF com restituição otimizada",
        "Apuração de ganho de capital e investimentos",
        "Regularização de CPF e CNPJ com pendências",
        "Assessoria na malha fina da Receita Federal"
      ]
    },
    {
      id: 'consultoria',
      category: 'departamento-pessoal',
      icon: <TrendingUp size={26} />,
      title: "Consultoria Contábil & DRE",
      description: "Transforme dados contábeis em inteligência para o seu negócio tomar decisões de crescimento embasadas.",
      features: [
        "Balanço Patrimonial e DRE simplificados",
        "Análise de lucratividade e margem operacional",
        "Indicadores financeiros periódicos",
        "Reuniões de acompanhamento estratégico"
      ]
    }
  ];

  const filteredServicos = activeTab === 'todos' 
    ? servicos 
    : servicos.filter(s => s.category === activeTab);

  return (
    <section id="servicos" className="section servicos-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">Soluções Completas</div>
          <h2 className="section-title">Serviços Contábeis Especializados</h2>
          <p className="section-subtitle">
            Tudo o que sua empresa precisa para operar com segurança fiscal, pagando o mínimo de impostos legalmente.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="servicos-tabs">
          <button 
            className={`tab-btn ${activeTab === 'todos' ? 'active' : ''}`}
            onClick={() => setActiveTab('todos')}
          >
            Todos os Serviços
          </button>
          <button 
            className={`tab-btn ${activeTab === 'abertura' ? 'active' : ''}`}
            onClick={() => setActiveTab('abertura')}
          >
            Abertura & Imposto
          </button>
          <button 
            className={`tab-btn ${activeTab === 'fiscal' ? 'active' : ''}`}
            onClick={() => setActiveTab('fiscal')}
          >
            Gestão Fiscal & Tributária
          </button>
          <button 
            className={`tab-btn ${activeTab === 'departamento-pessoal' ? 'active' : ''}`}
            onClick={() => setActiveTab('departamento-pessoal')}
          >
            Folha & Consultoria
          </button>
        </div>

        {/* Services grid */}
        <div className="servicos-grid">
          {filteredServicos.map((servico) => (
            <div key={servico.id} className="glass-card servico-card">
              <div className="servico-header">
                <div className="servico-icon">{servico.icon}</div>
              </div>
              <h3 className="servico-title">{servico.title}</h3>
              <p className="servico-desc">{servico.description}</p>
              
              <ul className="servico-features">
                {servico.features.map((feat, i) => (
                  <li key={i}>
                    <Check size={16} className="check-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="servico-footer">
                <a 
                  href={`https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Gostaria%20de%20saber%20mais%20sobre%20o%20servi%C3%A7o%20de%20${encodeURIComponent(servico.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="servico-link"
                >
                  <span>Solicitar Orçamento</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
