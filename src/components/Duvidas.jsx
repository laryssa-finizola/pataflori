import { perguntas, linkWhatsApp, mensagemDuvida } from '../dados.js'

export default function Duvidas() {
  return (
    <section className="duvidas" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="container duvidas-grade">
        <div className="duvidas-intro">
          <h2 className="titulo titulo--secao" id="duvidas-titulo">
            Perguntas frequentes
          </h2>
          <p>
            Não achou a sua?
            <br />
            <a className="link-whats" href={linkWhatsApp(mensagemDuvida)} target="_blank" rel="noopener noreferrer">
              Chame a gente no WhatsApp.
            </a>
          </p>
        </div>

        <div className="perguntas">
          {perguntas.map((item, indice) => (
            // name="duvidas": abrir uma pergunta fecha a outra.
            <details className="pergunta" name="duvidas" open={indice === 0} key={item.pergunta}>
              <summary>{item.pergunta}</summary>
              <p>{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
