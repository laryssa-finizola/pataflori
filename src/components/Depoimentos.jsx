import { depoimentos } from '../dados.js'
import { FlorLogo } from './Flores.jsx'

export default function Depoimentos() {
  // Sem depoimentos, a seção inteira some.
  if (depoimentos.length === 0) return null

  return (
    <section className="depoimentos" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <h2 className="titulo titulo--secao" id="depoimentos-titulo">
          Tutores que já combinam com seus pets
        </h2>
        <ul className="depos">
          {depoimentos.map((depo) => (
            <li key={depo.tutor}>
              <figure className={`depo depo--${depo.cor}`}>
                {depo.exemplo && <span className="depo-exemplo">exemplo</span>}
                <blockquote>{depo.texto}</blockquote>
                <figcaption>
                  <span className="depo-avatar">
                    <FlorLogo tamanho={22} />
                  </span>
                  <span>
                    <b>{depo.tutor}</b>, {depo.complemento}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
