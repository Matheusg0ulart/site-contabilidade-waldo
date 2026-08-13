import React, { useState } from 'react';
import { MessageSquare, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import './SimuladorProposta.css';

export default function SimuladorProposta() {
  const [tipoEmpresa, setTipoEmpresa] = useState('abrir');
  const [segmento, setSegmento] = useState('servicos');
  const [faturamento, setFaturamento] = useState('ate10k');
  const [funcionarios, setFuncionarios] = useState('socios');
  const [nome, setNome] = useState('');

  const tipoTextMap = {
    abrir: 'Quero Abrir um CNPJ',
    trocar: 'Quero Trocar de Contador',
    mei: 'Migração de MEI para ME',
    existente: 'Já tenho empresa e quero assessoria'
  };

  const segmentoTextMap = {
    servicos: 'Prestador de Serviços / Profissional Liberal',
    comercio: 'Comércio / Vendas',
    saude: 'Saúde & Clínicas',
    tech: 'Tecnologia / E-commerce',
    outros: 'Outros Segmentos'
  };

  const fatTextMap = {
    ate10k: 'Até R$ 10.000 / mês',
    ate30k: 'R$ 10.000 a R$ 30.000 / mês',
    ate100k: 'R$ 30.000 a R$ 100.000 / mês',
    acima100k: 'Acima de R$ 100.000 / mês'
  };

  const funcTextMap = {
    socios: 'Apenas os Sócios (Sem funcionários)',
    ate5: '1 a 5 funcionários',
    ate15: '6 a 15 funcionários',
    mais15: 'Mais de 15 funcionários'
  };

  const handleSimularWhatsApp = (e) => {
    e.preventDefault();
    
    const rawMessage = `Olá Waldo! Fiz uma simulação pelo site para minha empresa:\n\n` +
      `📌 *Nome/Razão Social:* ${nome.trim() || 'Cliente Site'}\n` +
      `🎯 *Objetivo:* ${tipoTextMap[tipoEmpresa]}\n` +
      `💼 *Segmento:* ${segmentoTextMap[segmento]}\n` +
      `💰 *Faturamento Estimado:* ${fatTextMap[faturamento]}\n` +
      `👥 *Equipe/Funcionários:* ${funcTextMap[funcionarios]}\n\n` +
      `Gostaria de receber o orçamento e a proposta sob medida.`;

    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(rawMessage)}`, '_blank');
  };

  return (
    <section id="simulador" className="section simulador-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">
            <Sparkles size={16} />
            <span>Simulador Rápido</span>
          </div>
          <h2 className="section-title">Calcule uma Proposta Personalizada</h2>
          <p className="section-subtitle">
            Selecione o perfil do seu negócio abaixo para receber uma estimativa rápida de mensalidade e benefícios sem compromisso.
          </p>
        </div>

        <div className="simulador-card glass-card">
          <form onSubmit={handleSimularWhatsApp} className="simulador-form">
            
            {/* Step 1: Objetivo */}
            <div className="form-group-block">
              <label className="form-block-label">1. Qual o seu objetivo atual?</label>
              <div className="options-grid grid-4">
                <button 
                  type="button"
                  className={`option-btn ${tipoEmpresa === 'abrir' ? 'selected' : ''}`}
                  onClick={() => setTipoEmpresa('abrir')}
                >
                  <span>Abrir novo CNPJ</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${tipoEmpresa === 'trocar' ? 'selected' : ''}`}
                  onClick={() => setTipoEmpresa('trocar')}
                >
                  <span>Trocar de Contador</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${tipoEmpresa === 'mei' ? 'selected' : ''}`}
                  onClick={() => setTipoEmpresa('mei')}
                >
                  <span>Migrar de MEI</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${tipoEmpresa === 'existente' ? 'selected' : ''}`}
                  onClick={() => setTipoEmpresa('existente')}
                >
                  <span>Já tenho Empresa</span>
                </button>
              </div>
            </div>

            {/* Step 2: Segmento */}
            <div className="form-group-block">
              <label className="form-block-label">2. Qual o segmento da empresa?</label>
              <div className="options-grid grid-4">
                <button 
                  type="button"
                  className={`option-btn ${segmento === 'servicos' ? 'selected' : ''}`}
                  onClick={() => setSegmento('servicos')}
                >
                  <span>Prestador de Serviços</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${segmento === 'comercio' ? 'selected' : ''}`}
                  onClick={() => setSegmento('comercio')}
                >
                  <span>Comércio / Vendas</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${segmento === 'saude' ? 'selected' : ''}`}
                  onClick={() => setSegmento('saude')}
                >
                  <span>Saúde / Médicos</span>
                </button>
                <button 
                  type="button"
                  className={`option-btn ${segmento === 'tech' ? 'selected' : ''}`}
                  onClick={() => setSegmento('tech')}
                >
                  <span>Tech / E-commerce</span>
                </button>
              </div>
            </div>

            {/* Step 3: Faturamento e Funcionários */}
            <div className="form-row-2">
              <div className="form-group-block">
                <label className="form-block-label">3. Faturamento mensal estimado</label>
                <select 
                  className="simulador-select" 
                  value={faturamento}
                  onChange={(e) => setFaturamento(e.target.value)}
                >
                  <option value="ate10k">Até R$ 10.000 / mês</option>
                  <option value="ate30k">R$ 10.000 a R$ 30.000 / mês</option>
                  <option value="ate100k">R$ 30.000 a R$ 100.000 / mês</option>
                  <option value="acima100k">Acima de R$ 100.000 / mês</option>
                </select>
              </div>

              <div className="form-group-block">
                <label className="form-block-label">4. Número de funcionários</label>
                <select 
                  className="simulador-select"
                  value={funcionarios}
                  onChange={(e) => setFuncionarios(e.target.value)}
                >
                  <option value="socios">Apenas os Sócios</option>
                  <option value="ate5">1 a 5 funcionários</option>
                  <option value="ate15">6 a 15 funcionários</option>
                  <option value="mais15">Mais de 15 funcionários</option>
                </select>
              </div>
            </div>

            {/* Step 4: Nome */}
            <div className="form-group-block">
              <label className="form-block-label">Seu Nome / Razão Social (Opcional)</label>
              <input 
                type="text" 
                className="simulador-input"
                placeholder="Ex: João da Silva / Empresa X"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            {/* Dynamic Recommendation Preview Card */}
            <div className="simulador-preview-box">
              <div className="preview-header">
                <Sparkles size={18} className="preview-sparkle-icon" />
                <span>Recomendação Estimada para o seu Perfil</span>
              </div>
              <div className="preview-content-grid">
                <div className="preview-item">
                  <span className="preview-label">Regime Sugerido:</span>
                  <strong className="preview-value">
                    {segmento === 'servicos' || segmento === 'tech' || segmento === 'saude'
                      ? 'Simples Nacional (com Fator R 6%)'
                      : segmento === 'comercio'
                      ? 'Simples Nacional Anexo I'
                      : 'Simples Nacional / Lucro Presumido'}
                  </strong>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Foco de Benefício:</span>
                  <strong className="preview-value highlight-gold">
                    {tipoEmpresa === 'abrir'
                      ? 'Abertura Rápida com Alíquota Mínima'
                      : tipoEmpresa === 'trocar'
                      ? 'Migração Sem Custos de Transição'
                      : tipoEmpresa === 'mei'
                      ? 'Desenquadramento MEI para ME Seguro'
                      : 'Otimização Fiscal e Redução de Impostos'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Submission */}
            <div className="simulador-submit-area">
              <div className="simulador-summary">
                <div className="summary-badge">
                  <CheckCircle2 size={16} />
                  <span>Envio direto e sem compromisso para o WhatsApp</span>
                </div>
                <p>Ao clicar no botão, sua simulação será enviada formatada ao WhatsApp de Waldo Ferreira para validação imediata da proposta.</p>
              </div>

              <button type="submit" className="btn btn-whatsapp btn-full btn-lg">
                <MessageSquare size={22} />
                <span>Enviar Minha Simulação no WhatsApp</span>
                <ArrowRight size={20} />
              </button>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}

