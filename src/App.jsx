import Cabecalho from './components/Cabecalho.jsx'
import Hero from './components/Hero.jsx'
import Faixa from './components/Faixa.jsx'
import Mimos from './components/Mimos.jsx'
import Par from './components/Par.jsx'
import ComoFunciona from './components/ComoFunciona.jsx'
import Depoimentos from './components/Depoimentos.jsx'
import Duvidas from './components/Duvidas.jsx'
import Chamada from './components/Chamada.jsx'
import Rodape from './components/Rodape.jsx'

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Hero />
        <Faixa />
        <Mimos />
        <Par />
        <ComoFunciona />
        <Depoimentos />
        <Duvidas />
        <Chamada />
      </main>
      <Rodape />
    </>
  )
}
