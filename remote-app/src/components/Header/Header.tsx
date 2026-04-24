import './header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">MyApp</div>

        <nav className="nav">
          <a href="/" className="nav-link">Home</a>
          <a href="/about" className="nav-link">About</a>
          <a href="/services" className="nav-link">Services</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
      </div>
    </header>
  )
}


export default Header