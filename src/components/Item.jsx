import { Link } from "react-router-dom";

import "./Item.css";

const Item = ({ producto }) => {
  return (
    <div className="item-card">

      <img
        className="item-image"
        src={producto.imagen}
        alt={producto.nombre}
      />

      <h3 className="item-title">
        {producto.nombre}
      </h3>

      <p className="item-price">
        ${producto.precio}
      </p>

      <Link to={`/producto/${producto.id}`}>
        <button className="item-button">
          Ver detalle
        </button>
      </Link>

    </div>
  );
};

export default Item;