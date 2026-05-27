import { Link } from "react-router-dom";

import CartWidget from "./CartWidget";

import "./NavBar.css";

const NavBar = () => {

  return (
    <nav className="navbar">

      <div className="nav-logo">
        PetShop
      </div>

      <div className="nav-links">

        <Link to="/">
          Inicio
        </Link>

        <Link to="/productos">
          Productos
        </Link>

        <Link to="/carrito">

          <CartWidget />

        </Link>

      </div>

    </nav>
  );
};

export default NavBar;