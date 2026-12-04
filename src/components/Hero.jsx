function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__tag">Novo • Versão 1.0</span>
          <h1>Estude com foco e sem estresse.</h1>
          <p>
            O Foco ajuda você a organizar metas, provas e horários de estudo em um só lugar,
            de um jeito simples e leve.
          </p>
          <div className="hero__actions">
            <a href="#contato" className="button">
              Quero experimentar
            </a>
            <a href="#beneficios" className="button button--ghost">
              Ver benefícios
            </a>
          </div>
        </div>

        <div className="hero__card" aria-hidden="true">
          <p className="hero__card-label">Sessão atual</p>
          <p className="hero__card-time">25:00</p>
          <p className="hero__card-subject">Cálculo I</p>
          <div className="hero__card-bar">
            <div className="hero__card-progress" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
