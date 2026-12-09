import './Header.css'

const Header = () => {
  return (
    <header>
      <nav className="navbar_container">
        <p className="navbar_logo">Anderson Estrada</p>

        <ul className="navbar__menu">
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Sobre mí</a></li>
          <li><a href="#">Proyectos</a></li>
          <li><a href="#">Experticia</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </nav>
    </header>
);
}

export default Header