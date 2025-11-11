import "./Navbar.css"

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <ul>
          <li> Inicio </li>
          <li> Baul </li>
          <li> Contacto </li>
        </ul>
        <CartWidget/>
      </nav>
    </div>
  );
}

export default Navbar;
