import arte from '../assets/hero-arte.webp'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="container hero-grade">
        <div className="hero-texto">
          <p className="sobretitulo">Acessórios para pets &amp; suas pessoas</p>
          <h1 className="titulo hero-titulo" id="hero-titulo">
            A vida é<br />
            mais fofa<br />
            <span className="destaque">
              juntinho.
              <svg className="pincelada" viewBox="0 0 320 18" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M3 13.5C55 9 160 5.5 317 2.2c.9 0 1 .9.2 1.1C190 8.8 88 13.8 6.5 17.3 3.2 17.5 1 16 3 13.5Z" />
              </svg>
            </span>
          </h1>
          <p className="hero-descricao">
            Bandanas, scrunchies e plaquinhas para você e seu pet combinarem nos pequenos momentos.
          </p>
          <div className="hero-acoes">
            <a className="botao botao--escuro" href="#mimos">
              Conhecer os mimos
            </a>
            <p className="bilhete" aria-hidden="true">
              pra dar match
              <br />
              com seu xodó
            </p>
          </div>
        </div>
        <img
          className="hero-arte"
          src={arte}
          width="628"
          height="542"
          fetchPriority="high"
          alt="Shih-tzu usando uma bandana xadrez rosa e amarela sobre uma flor rosa, ao lado de um scrunchie com a mesma estampa"
        />
      </div>
    </section>
  )
}
