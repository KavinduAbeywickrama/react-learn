import React from "react";
import { useState, useEffect } from "react";

export default function FetchExample() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div> Loading .... </div>;

  return (
    <div>
      <h1> Products </h1>
      <div>
        {products?.map((product) => (
          <div>
            <img src={product.image} alt={product.title} />
          </div>
        ))}
      </div>
      <h2>{products.title}</h2>
    </div>
  );
}
