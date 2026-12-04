function BenefitCard({ icon, title, description }) {
  return (
    <article className="card">
      <span className="card__icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default BenefitCard
