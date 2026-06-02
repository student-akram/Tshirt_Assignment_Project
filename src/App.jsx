import { useEffect, useState } from "react";

import ProductForm from "./components/ProductForm";
import ProductCard from "./components/ProductCard";

import API from "./services/api";

import "./App.css";

function App() {

  const [products, setProducts] =
    useState([]);

  const fetchProducts = async () => {

    try {

      const response =
        await API.get("/products");

      setProducts(
        response.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchProducts();

  }, []);

  return (

    <div className="container">

      <h1>
        AI Powered T-Shirt Store
      </h1>

      <ProductForm
        fetchProducts={fetchProducts}
      />

      <div className="products-grid">

        {
          products.map(product => (

            <ProductCard
              key={product._id}
              product={product}
              fetchProducts={fetchProducts}
            />

          ))
        }

      </div>

    </div>
  );
}

export default App;