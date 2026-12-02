import par from '../assets/par.webp'

export default function Par() {
  return (
    <section className="par" aria-labelledby="par-titulo">
      <div className="container par-grade">
        <img
          className="par-arte"
          src={par}
          width="518"
          height="344"
          loading="lazy"
          alt="Cartão com uma bandana e um scrunchie da mesma estampa xadrez e a frase: um pra você, um pro seu xodó"
        />
        <div className="par-texto">
          <p className="sobretitulo">O par perfeito já existe: vocês.</p>
          <h2 className="titulo titulo--grande" id="par-titulo">
            A gente só
            <br />
            combina o look.
          </h2>
          <p className="par-descricao">
            Da voltinha na rua à foto favorita: a Pataflori leva um pouco da conexão de vocês para os acessórios.
          </p>
        </div>
      </div>
    </section>
  )
}
