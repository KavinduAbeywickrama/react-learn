import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fakeProducts = [
    { id: 1, name: "Laptop", price: "$1000", description: "A high performance laptop for work and gaming" },
    { id: 2, name: "Smartphone", price: "$600", description: "A sleek smartphone with excellent camera quality" },
    { id: 3, name: "Headphones", price: "$150", description: "Noise-cancelling headphones for immersive sound experience" },
  ];

  const fetchProductById = (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = fakeProducts.find((p) => p.id === parseInt(id));
        resolve(product);
      }, 500);
    });
  };

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then((data) => {
        if (data) {
          setProduct(data);
          setError(null);
        } else {
          setError("Product not found");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch Product");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2 style={{ color: "#2c3e50" }}>{product.name}</h2>
      <p style={{ color: "#34495e" }}>Product ID: {id}</p>
      <p>Price: {product.price}</p>
      <p>Description: {product.description}</p>

      <Link to="/products">
        <button
          style={{
            color: "white",
            backgroundColor: "#2980b9",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Back to Product List
        </button>
      </Link>
    </div>
  );
}
