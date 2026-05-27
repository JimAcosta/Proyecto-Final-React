import { Link } from "react-router-dom";

import "./Home.css";

const Home = () => {

  return (
    <div className="home-container">

      <section className="hero">

        <div className="hero-content">

          <h1>
            Todo para tus mascotas
          </h1>

          <p>
            Alimentos, juguetes y accesorios
            con la mejor calidad.
          </p>

          <Link to="/productos">

            <button className="hero-button">
              Ver Productos
            </button>

          </Link>

        </div>

      </section>

      <section className="home-section">

        <h2>
          Bienvenido a PetShop
        </h2>

        <p>
          Encontrá productos premium para
          perros, gatos y todas tus mascotas
          favoritas.
        </p>

      </section>

    </div>
  );
};

export default Home;