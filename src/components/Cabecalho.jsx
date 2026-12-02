import Logo from './Logo.jsx'
import { linkWhatsApp, mensagemGeral } from '../dados.js'

export default function Cabecalho() {
  return (
    <>
      <p className="aviso" id="topo">
        um pouquinho de cor. um montão de amor.
      </p>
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
