import { useParams } from "react-router-dom";

import { useEffect, useState, useContext } from "react";

import { CartContext } from "../context/CartContext";

import "./ProductDetail.css";

const ProductDetail = () => {

  const { id } = useParams();

  const [producto, setProducto] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {

    fetch("/src/data/productos.json")
      .then((res) => res.json())
      .then((data) => {

        const encontrado = data.find(
          (prod) => prod.id == id
        );

        setProducto(encontrado);

      });

  }, [id]);

  if (!producto) return <p>Cargando...</p>;

  return (
    <div className="detail-container">

      <img
        className="detail-image"
        src={producto.imagen}
        alt={producto.nombre}
      />

      <div className="detail-info">

        <h2 className="detail-title">
          {producto.nombre}
        </h2>

        <p className="detail-description">
          {producto.descripcion}
        </p>

        <p className="detail-price">
          ${producto.precio}
        </p>

        <button
          className="detail-button"
          onClick={() => addToCart(producto)}
        >
          Agregar al carrito
        </button>

      </div>

    </div>
  );
};

export default ProductDetail;