import React, { useState, useMemo } from "react";
import ProductItem from "./ProductItem";
import { useNavigate } from "react-router-dom";

export default function UseMemoExample() {
  const initialProducts = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
    { id: 3, name: "Tablet", price: 300 },
  ];

  const [maxPrice, setMaxPrice] = useState(1000);
  const [count, setCount] = useState(0);
    const navigate = useNavigate();

    const goHome = () => {
    navigate("/"); // Navigate to the home route
  };

  const containerStyle = {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  };

  const buttonStyle = {
    backgroundColor: "#3B82F6",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "10px 16px",
    marginTop: "20px",
    cursor: "pointer",
  };


  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => product.price <= maxPrice);
  }, [maxPrice]);

  return (
    <div>
      <div>
        <h2> Prod List with Use memo and react.memo </h2>
      </div>
      <div>
        <div>
          <label> Max Price : ${maxPrice}</label>
          <input
            type="range"
            min="0"
            max="1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
        <div>
          <h4> Counter : {count} </h4>
          <button onClick={() => setCount(count + 1)}> Increment </button>
        </div>
      </div>
      <ul>
        {filteredProducts?.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </ul>
      <div>
              <button style={buttonStyle} onClick={goHome}>
        Go Home
      </button>
      </div>
    </div>
  );
}
