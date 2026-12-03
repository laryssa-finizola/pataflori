import { useLayoutEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { linkWhatsApp, mensagemGeral } from '../dados.js'

export default function Cabecalho() {
  const [tema, setTema] = useState(() => {
    try {
      const salvo = localStorage.getItem('pataflori-tema')
      if (salvo === 'escuro' || salvo === 'claro') return salvo
    } catch {
      // O tema continua disponível quando o navegador bloqueia o armazenamento.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'
  })

  useLayoutEffect(() => {
    document.documentElement.dataset.tema = tema
    document.querySelector('meta[name="theme-color"]').content = tema === 'escuro' ? '#000000' : '#FCF183'
  }, [tema])

  function alternarTema() {
    const proximo = tema === 'escuro' ? 'claro' : 'escuro'
    setTema(proximo)
    try {
      localStorage.setItem('pataflori-tema', proximo)
    } catch {
      // A escolha ainda vale durante esta visita.
    }
  }

  return (
    <>
      <div className="aviso" id="topo">
        <span>um pouquinho de cor. um montão de amor.</span>
        <button type="button" className="controle-tema" aria-pressed={tema === 'escuro'} onClick={alternarTema}>
          <span className="interruptor" aria-hidden="true" />
          Modo escuro
        </button>
      </div>
      <header className="cabecalho">
        <div className="container cabecalho-grade">
          <Logo />
          <nav className="menu" aria-label="Seções da página">
            <a href="#mimos">Os mimos</a>
            <a href="#como-funciona">Como funciona</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a className="botao" href={linkWhatsApp(mensagemGeral)} target="_blank" rel="noopener noreferrer">
            Quero combinar
          </a>
        </div>
      </header>
    </>
  )
}
