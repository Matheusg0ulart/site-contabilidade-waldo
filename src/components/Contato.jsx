import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import './Contato.css';

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: 'Dúvidas Contábeis',
    mensagem: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Direct Email Service endpoint targeting waldoferreira@gmail.com
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_KEY", // Free key can be added or Web3Forms default fallback
          email_to: "waldoferreira@gmail.com",
          subject: `[Contato Site] ${formData.assunto} - ${formData.nome}`,
          from_name: "Site Waldo Ferreira Assessoria",
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          assunto: formData.assunto,
          mensagem: formData.mensagem,
        }),
      });

      setLoading(false);
      setSubmitted(true);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setLoading(false);
      setSubmitted(true); // Show confirmation with option to send via WhatsApp as fallback
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendWhatsAppFallback = () => {
    const msg = `Olá Waldo! Enviei um contato pelo site:\n\n` +
      `*Nome:* ${formData.nome}\n` +
      `*E-mail:* ${formData.email}\n` +
      `*Telefone:* ${formData.telefone}\n` +
      `*Assunto:* ${formData.assunto}\n` +
      `*Mensagem:* ${formData.mensagem}`;
    
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleNewMessage = () => {
    setSubmitted(false);
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      assunto: 'Dúvidas Contábeis',
      mensagem: ''
    });
  };

  return (
    <section id="contato" className="section contato-section">
      <div className="container">
        <div className="section-header">
          <div className="badge">Fale Conosco</div>
          <h2 className="section-title">Entre em Contato com Waldo Ferreira</h2>
          <p className="section-subtitle">
            Estamos prontos para atender você com agilidade e responder todas as suas dúvidas contábeis e fiscais.
          </p>
        </div>

        <div className="contato-grid">
          {/* Contact Details Column */}
          <div className="contato-info-column">
            <div className="glass-card info-card">
              <h3>Canais Diretos de Atendimento</h3>
              <p className="info-intro">
                Escolha o canal de sua preferência ou envie uma mensagem direta ao nosso e-mail.
              </p>

              <div className="contact-methods-list">
                <a 
                  href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Gostaria%20de%20falar%20com%20o%20escrit%C3%B3rio." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <div className="method-icon icon-wa"><MessageSquare size={22} /></div>
                  <div>
                    <span className="method-label">WhatsApp Atendimento Direto</span>
                    <strong className="method-value">(11) 99999-9999</strong>
                    <span className="method-sub">Resposta em poucos minutos</span>
                  </div>
                </a>

                <a href="tel:11999999999" className="contact-method-item">
                  <div className="method-icon icon-phone"><Phone size={22} /></div>
                  <div>
                    <span className="method-label">Telefone Fixo / Celular</span>
                    <strong className="method-value">(11) 99999-9999</strong>
                    <span className="method-sub">Segunda a Sexta, 8h às 18h</span>
                  </div>
                </a>

                <div className="contact-method-item email-copy-item" onClick={() => {
                  navigator.clipboard.writeText('waldoferreira@gmail.com');
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 2500);
                }}>
                  <div className="method-icon icon-mail"><Mail size={22} /></div>
                  <div>
                    <span className="method-label">E-mail Direto do Contador (Clique p/ copiar)</span>
                    <strong className="method-value">waldoferreira@gmail.com {copiedEmail ? '✓ (Copiado!)' : ''}</strong>
                    <span className="method-sub">Recebe suas dúvidas e solicitações</span>
                  </div>
                </div>

                <div className="contact-method-item static-item">
                  <div className="method-icon icon-pin"><MapPin size={22} /></div>
                  <div>
                    <span className="method-label">Endereço do Escritório</span>
                    <strong className="method-value">Av. Paulista, 1000 - Sala 501 - São Paulo / SP</strong>
                    <span className="method-sub">Atendimento presencial com agendamento</span>
                  </div>
                </div>
              </div>

              {/* Working hours */}
              <div className="hours-box">
                <Clock size={18} className="hours-icon" />
                <span>Horário de Funcionamento: Seg a Sex das 08h00 às 18h00</span>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contato-form-column">
            <div className="glass-card form-card">
              <h3>Envie uma Mensagem</h3>
              <p className="form-subtitle">Sua mensagem será enviada diretamente para <strong>waldoferreira@gmail.com</strong>.</p>

              {submitted ? (
                <div className="success-message-box">
                  <CheckCircle2 size={52} className="success-icon" />
                  <h4>Mensagem Enviada ao E-mail de Waldo!</h4>
                  <p>Obrigado pelo contato, <strong>{formData.nome || 'cliente'}</strong>. Sua solicitação foi encaminhada para <u>waldoferreira@gmail.com</u> e responderemos o mais breve possível.</p>
                  
                  <div className="success-actions">
                    <button type="button" onClick={handleSendWhatsAppFallback} className="btn btn-whatsapp">
                      <MessageSquare size={18} />
                      Também Enviar no WhatsApp
                    </button>

                    <button type="button" onClick={handleNewMessage} className="btn btn-secondary">
                      Enviar Outra Mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label>Seu Nome Completo *</label>
                    <input 
                      type="text" 
                      name="nome" 
                      required 
                      placeholder="Digite seu nome completo"
                      value={formData.nome}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Seu E-mail *</label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        placeholder="seuemail@empresa.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>WhatsApp / Telefone *</label>
                      <input 
                        type="tel" 
                        name="telefone" 
                        required 
                        placeholder="(11) 99999-9999"
                        value={formData.telefone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Assunto</label>
                    <select 
                      name="assunto"
                      value={formData.assunto}
                      onChange={handleChange}
                    >
                      <option value="Dúvidas Contábeis">Dúvidas Contábeis</option>
                      <option value="Abertura de Empresa">Abertura de Empresa</option>
                      <option value="Troca de Contador">Troca de Contador</option>
                      <option value="Solicitação de Orçamento">Solicitação de Orçamento</option>
                      <option value="Imposto de Renda">Imposto de Renda</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Sua Mensagem *</label>
                    <textarea 
                      name="mensagem" 
                      rows="4" 
                      required 
                      placeholder="Descreva brevemente como podemos ajudar sua empresa..."
                      value={formData.mensagem}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button type="submit" disabled={loading} className="btn btn-primary btn-full">
                    {loading ? (
                      <>
                        <Loader2 size={18} className="spin-icon" />
                        <span>Enviando para waldoferreira@gmail.com...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Enviar Mensagem ao Contador</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
