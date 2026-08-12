import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import './Faq.css';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Como funciona o processo de troca de contador para a Waldo Ferreira Assessoria?",
      answer: "É muito simples e nós cuidamos de praticamente tudo! Você avisa seu contador atual sobre o encerramento do contrato e nós fazemos a solicitação direta da sua documentação fiscal, contábil e de folha de pagamento, sem que você tenha dor de cabeça."
    },
    {
      question: "Qual o valor da mensalidade contábil para o meu negócio?",
      answer: "Nossos planos são personalizados de acordo com o porte da sua empresa, regime tributário (MEI, Simples Nacional, Lucro Presumido) e número de funcionários. Faça uma simulação rápida em nosso site ou fale no WhatsApp para receber o orçamento exato."
    },
    {
      question: "Como envio minhas notas e comprovantes mensais?",
      answer: "Nossa contabilidade é 100% digital e prática! Você pode enviar relatórios e comprovantes diretamente pelo WhatsApp, e-mail ou portal do cliente pelo celular, sem precisar imprimir papel."
    },
    {
      question: "Quanto tempo demora para abrir um novo CNPJ?",
      answer: "O processo de abertura varia de acordo com a prefeitura e junta comercial do estado, mas geralmente leva entre 3 a 10 dias úteis com todo o suporte e assessoria do nosso escritório."
    },
    {
      question: "Vocês fazem o planejamento tributário para pagar menos impostos?",
      answer: "Com certeza! Fazemos um estudo completo do seu faturamento e atividades para enquadrar sua empresa na menor alíquota tributária permitida por lei (como a análise do Fator R no Simples Nacional)."
    },
    {
      question: "O que está incluso na mensalidade contábil?",
      answer: "Está incluso a apuração de todos os impostos federais, estaduais e municipais, emissão de guias (DAS, PIS, COFINS, ISS), folha de pagamento, pro-labore, eSocial, entrega de todas as obrigações acessórias anuais e atendimento de dúvidas via WhatsApp e telefone."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">
            <HelpCircle size={16} />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 className="section-title">Perguntas Frequentes</h2>
          <p className="section-subtitle">
            Respostas objetivas para as principais dúvidas de quem quer abrir ou organizar a contabilidade da empresa.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item glass-card ${openIndex === index ? 'active' : ''}`}
            >
              <button className="faq-question-btn" onClick={() => toggleFaq(index)}>
                <span className="faq-question-text">{faq.question}</span>
                <ChevronDown size={20} className={`faq-chevron ${openIndex === index ? 'rotate' : ''}`} />
              </button>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-cta-box">
          <p>Ficou com alguma dúvida específica que não encontrou aqui?</p>
          <a 
            href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20contabilidade." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageSquare size={18} />
            Tirar Dúvida no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
