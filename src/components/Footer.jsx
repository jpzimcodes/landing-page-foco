const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {currentYear} Foco. Projeto fictício desenvolvido para fins acadêmicos.</p>
      </div>
    </footer>
  )
}

export default Footer
