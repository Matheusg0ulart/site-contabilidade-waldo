import React from 'react';
import { MessageSquare, Phone, Calculator } from 'lucide-react';
import './MobileQuickBar.css';

export default function MobileQuickBar() {
  return (
    <div className="mobile-quick-bar">
      <a 
        href="https://wa.me/5511999999999?text=Ol%C3%A1%20Waldo!%20Vim%20pelo%20site%20e%20gostaria%20de%20falar%20no%20WhatsApp." 
        target="_blank" 
        rel="noopener noreferrer" 
        className="quick-bar-btn quick-whatsapp"
      >
        <MessageSquare size={18} />
        <span>WhatsApp</span>
      </a>

      <a href="#simulador" className="quick-bar-btn quick-simular">
        <Calculator size={18} />
        <span>Simular</span>
      </a>

      <a href="tel:11999999999" className="quick-bar-btn quick-call">
        <Phone size={18} />
        <span>Ligar</span>
      </a>
    </div>
  );
}
