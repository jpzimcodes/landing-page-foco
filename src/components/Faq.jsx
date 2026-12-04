import { useState } from 'react'
import { faqItems } from '../data/content.js'

function Faq() {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section id="faq" className="section">
      <div className="container container--narrow">
        <h2 className="section__title">Perguntas frequentes</h2>

        <ul className="faq">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <li key={item.id} className="faq__item">
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p className="faq__answer">{item.answer}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Faq
