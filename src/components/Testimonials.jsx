import { testimonials } from '../data/content.js'

function Testimonials() {
  return (
    <section id="depoimentos" className="section section--alt">
      <div className="container">
        <h2 className="section__title">Quem usa, recomenda</h2>
        <p className="section__subtitle">Depoimentos fictícios de estudantes.</p>

        <div className="grid grid--three">
          {testimonials.map((person) => (
            <figure key={person.id} className="testimonial">
              <blockquote>“{person.text}”</blockquote>
              <figcaption>
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
