import { produtos, linkWhatsApp } from '../dados.js'

export default function Mimos() {
  return (
    <section className="mimos" id="mimos" aria-labelledby="mimos-titulo">
      <div className="container">
        <div className="mimos-cabeca">
          <div>
            <p className="sobretitulo">Conheça os acessórios</p>
            <h2 className="titulo titulo--grande" id="mimos-titulo">
              Um mimo pra ele.
              <br />
              Outro pra você.
            </h2>
          </div>
          <p className="mimos-nota">A mesma estampa, dois jeitinhos de usar. E um detalhe só dele.</p>
        </div>

        <ul className="vitrine">
          {produtos.map((produto) => (
            <li className="produto" key={produto.id}>
              <div className={`produto-foto produto-foto--${produto.fundo}`}>
                <span className="produto-rotulo">{produto.rotulo}</span>
                <img
                  src={produto.imagem}
                  alt={produto.alt}
                  width={produto.largura}
                  height={produto.altura}
                  loading="lazy"
                  style={produto.posicao}
                />
              </div>
              <div className="produto-linha">
                <h3 className="titulo produto-nome">{produto.nome}</h3>
                <span className="produto-numero" aria-hidden="true">
                  {produto.numero}
                </span>
              </div>
              <p className="produto-descricao">{produto.descricao}</p>
              <a
                className="botao botao--pequeno"
                href={linkWhatsApp(produto.mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Quero ${produto.nome.toLowerCase()} (abre o WhatsApp)`}
              >
                Quero
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
