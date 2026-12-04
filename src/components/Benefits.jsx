import BenefitCard from './BenefitCard.jsx'
import { benefits } from '../data/content.js'

function Benefits() {
  return (
    <section id="beneficios" className="section">
      <div className="container">
        <h2 className="section__title">Tudo o que você precisa para estudar melhor</h2>
        <p className="section__subtitle">
          Ferramentas simples que cabem na sua rotina.
        </p>

        <div className="grid">
          {benefits.map((item) => (
            <BenefitCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
