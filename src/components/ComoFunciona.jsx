import { passos } from '../dados.js'

export default function ComoFunciona() {
  return (
    <section className="como" id="como-funciona" aria-labelledby="como-titulo">
      <div className="container">
        <h2 className="titulo titulo--secao" id="como-titulo">
          Como funciona a encomenda
        </h2>
        <ol className="passos">
          {passos.map((passo, indice) => (
            <li className="passo" key={passo.titulo}>
              <span className="passo-numero" aria-hidden="true">
                {indice + 1}
              </span>
              <h3 className="titulo passo-titulo">{passo.titulo}</h3>
              <p className="passo-texto">{passo.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
