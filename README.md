# 📊 Waldo Ferreira Assessoria Contábil

[![React](https://img.shields.io/badge/React-18.2-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?logo=vite)](https://vitejs.dev/)
[![Status](https://img.shields.io/badge/Status-Ativo-success)](#)
[![License](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](#)

> Website institucional e plataforma interativa de captação de clientes para a **Waldo Ferreira Assessoria Contábil**. Desenvolvido com foco em alta conversão, design moderno com *glassmorphic UI*, interatividade em tempo real e experiência do usuário impecável.

---

## 🌟 Funcionalidades Principais

- ⚡ **Simulador de Proposta em Tempo Real**: Permite que potenciais clientes selecionem o objetivo (abrir empresa, trocar de contador, migrar MEI), segmento, faturamento e número de funcionários, visualizando recomendações tributárias dinâmicas (ex: Fator R) antes de enviar a solicitação formatada para o WhatsApp.
- 📱 **Mobile First & Responsive Quick Bar**: Barra de atalhos rápidos fixada no rodapé para telas móbiles (WhatsApp, Simulador, Ligação direta).
- 💬 **Widget Flutuante do WhatsApp**: Popover interativo com balão de boas-vindas e atendimento humanizado.
- 🎯 **ScrollSpy Navigation**: Navbar inteligente com transição de opacidade no scroll e indicador da seção visível em tempo real.
- ✉️ **Formulário de Contato Inteligente**: Envio direto para e-mail (`waldoferreira@gmail.com`) com cópia rápida de e-mail e integração fallback via WhatsApp.
- 🔍 **SEO & Dados Estruturados**: Metadados completíssimos (Open Graph, Twitter Cards, Schema.org `AccountingService`) para indexação otimizada no Google e compartilhamento em redes sociais.

---

## 🛠️ Tecnologias Utilizadas

- **Core**: [React 18](https://reactjs.org/) + [Vite 5](https://vitejs.dev/)
- **Estilização**: Vanilla CSS com Design System moderno (CSS Variables, Flexbox/Grid, Glassmorphism, Backdrop Blur)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Fontes**: Google Fonts (Outfit & Inter)

---

## 📂 Estrutura de Diretórios

```text
site-contabilidade-waldo/
├── public/
│   ├── favicon.svg             # Favicon vetorial com escudo da assessoria
│   ├── hero-office.jpg         # Imagem principal da seção Hero
│   └── waldo-portrait.jpg      # Foto do contador no perfil institucional
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .css           # Header responsivo com ScrollSpy
│   │   ├── Hero.jsx / .css             # Seção principal com destaques e estatísticas
│   │   ├── Diferenciais.jsx / .css     # Pontos fortes do escritório
│   │   ├── Servicos.jsx / .css         # Cards de serviços contábeis com abas
│   │   ├── SimuladorProposta.jsx / .css# Simulador de orçamento com recomendação em tempo real
│   │   ├── Sobre.jsx / .css            # Apresentação de Waldo Ferreira e CRC
│   │   ├── Depoimentos.jsx / .css      # Prova social e avaliações de clientes
│   │   ├── Faq.jsx / .css              # Perguntas frequentes estilo sanfona/accordion
│   │   ├── Contato.jsx / .css          # Canais diretos e formulário de contato
│   │   ├── Footer.jsx / .css           # Rodapé institucional com links rápidos
│   │   ├── MobileQuickBar.jsx / .css   # Barra inferior rápida para mobile
│   │   └── WhatsAppFloat.jsx / .css    # Widget flutuante com balão de saudação
│   ├── styles/
│   │   └── global.css          # Design system global, variáveis e reset
│   ├── App.jsx                 # Componente raiz da aplicação
│   └── main.jsx                # Ponto de entrada do React
├── index.html                  # HTML principal com SEO e Schema.org
├── vite.config.js              # Configuração do Vite
└── package.json                # Dependências e scripts do projeto
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Passos
1. Clone este repositório:
   ```bash
   git clone https://github.com/Matheusg0ulart/site-contabilidade-waldo.git
   cd site-contabilidade-waldo
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra no navegador:
   ```text
   http://localhost:5173
   ```

---

## 🏗️ Gerar Build de Produção

Para compilar o projeto para implantação em produção:

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`, prontos para serem hospedados na Vercel, Netlify ou servidor próprio.

---

## 📞 Contato & Suporte

- **Empresa**: Waldo Ferreira Assessoria Contábil
- **E-mail**: [waldoferreira@gmail.com](mailto:waldoferreira@gmail.com)
- **Atendimento**: Segunda a Sexta, 8h às 18h

---

*Desenvolvido com excelência técnica para impulsar a presença digital da Waldo Ferreira Assessoria Contábil.*
