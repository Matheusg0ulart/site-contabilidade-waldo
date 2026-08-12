import React from 'react';
import { MessageCircle } from 'lucide-react';
import './WhatsAppFloat.css';

export default function WhatsAppFloat() {
  return (
    <a 
      href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Vim%20pelo%20site%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20assessoria%20cont%C3%A1bil." 
      target="_blank" 
      rel="noopener noreferrer" 
      className="whatsapp-float-btn"
      aria-label="Falar no WhatsApp com Waldo Ferreira Assessoria Contábil"
      title="Falar no WhatsApp"
    >
      <MessageCircle size={32} className="whatsapp-icon" />
    </a>
  );
}
