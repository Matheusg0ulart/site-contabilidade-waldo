import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Diferenciais from './components/Diferenciais'
import Servicos from './components/Servicos'
import SimuladorProposta from './components/SimuladorProposta'
import Sobre from './components/Sobre'
import Depoimentos from './components/Depoimentos'
import Faq from './components/Faq'
import Contato from './components/Contato'
import Footer from './components/Footer'
import MobileQuickBar from './components/MobileQuickBar'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  return (
    <div className="app-main-layout">
      <Navbar />
      <main>
        <Hero />
        <Diferenciais />
        <Servicos />
        <SimuladorProposta />
        <Sobre />
        <Depoimentos />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <MobileQuickBar />
      <WhatsAppFloat />
    </div>
  )
}

export default App
