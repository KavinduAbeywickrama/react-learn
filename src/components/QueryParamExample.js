import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function QueryParamExample() {
  const products = [
    { id: 1, name: "Laptop", category: "electronics", price: 999 },
    { id: 2, name: "Smartphone", category: "electronics", price: 699 },
    { id: 3, name: "Desk Chair", category: "furniture", price: 199 },
    { id: 4, name: "Coffee Table", category: "furniture", price: 299 },
    { id: 5, name: "Headphones", category: "electronics", price: 199 },
    { id: 6, name: "Bookshelf", category: "furniture", price: 149 },
    { id: 7, name: "Jeans", category: "clothing", price: 79 },
    { id: 8, name: "T-Shirt", category: "clothing", price: 29 },
    { id: 9, name: "Jacket", category: "clothing", price: 129 },
    { id: 10, name: "Blender", category: "appliances", price: 89 },
  ];

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const [filter, setFilter] = useState(category);

  const filteredProducts = products.filter((product) =>
    category === "all" ? true : product.category === category
  );

  const handleFilterChange = (e) => {
    const newCategory = e.target.value;
    setFilter(newCategory);

    setSearchParams({ category: newCategory });
  };

  return (
    <div>
      <h2>Products Catalog</h2>

      <div>
        <label>Filter by category: </label>
        <select value={filter} onChange={handleFilterChange}>
          <option value="all">All</option>
          <option value="electronics">Electronics</option>
          <option value="furniture">Furniture</option>
          <option value="clothing">Clothing</option>
          <option value="appliances">Appliances</option>
        </select>
      </div>

      <p>Current Filter: {category}</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <li key={product.id}>
              <span style={{ color: "#2c3e50", fontWeight: "bold" }}>
                {product.name}
              </span>
              <span style={{ color: "#34495e", marginLeft: "10px" }}>
                (${product.price}) - {product.category}
              </span>
            </li>
          ))
        ) : (
          <p> No Products Found. </p>
        )}
      </ul>
    </div>
  );
}
