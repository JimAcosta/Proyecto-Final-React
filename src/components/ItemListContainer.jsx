import { useEffect, useState } from "react";

import Item from "./Item";

import "./ItemListContainer.css";

const ItemListContainer = () => {

  const [productos, setProductos] = useState([]);

  useEffect(() => {

    fetch("/src/data/productos.json")
      .then((response) => response.json())
      .then((data) => setProductos(data));

  }, []);

  return (
    <div className="products-container">

      {productos.map((producto) => (
        <Item
          key={producto.id}
          producto={producto}
        />
      ))}

    </div>
  );
};

export default ItemListContainer;