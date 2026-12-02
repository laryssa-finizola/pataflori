import { FlorDecorativa } from './Flores.jsx'

export default function Chamada() {
  return (
    <section className="chamada" aria-labelledby="chamada-titulo">
      <FlorDecorativa className="flor-decor flor-decor--esq" cor="#FD5CCB" rotacao={12} />
      <FlorDecorativa className="flor-decor flor-decor--dir" cor="#FBB1E5" rotacao={-18} />
      <h2 className="titulo chamada-titulo" id="chamada-titulo">
        Seu pet. Seu par.
        <br />
        Seu xodó.
      </h2>
      <p className="chamada-texto">Encontre o mimo com a carinha de vocês.</p>
      <a className="botao botao--chamada" href="#mimos">
        Ver os acessórios
      </a>
    </section>
  )
}
