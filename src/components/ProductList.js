import { Link } from "react-router-dom";

export default function ProductList() {
  const fakeProducts = [
    {
      id: 1,
      name: "Laptop ",
      price: "$1000",
      description: " A high performance laptop for work and gaming ",
    },
    {
      id: 2,
      name: "Smartphone ",
      price: "$600",
      description: " A sleek smartphone with excellent camera quality ",
    },
    {
      id: 3,
      name: "Headphones ",
      price: "$150",
      description:
        " Noise-cancelling headphones for immersive sound experience ",
    },
  ];

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f0f4f8",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        margin: "20px",
      }}
    >
      <h2> Product List </h2>
      <ul style={{ listStyle: "none", padding: "0" }}>
        {fakeProducts.map((product) => (
          <li style={{ margin: "10px 0", textDecoration: "none" }}>
            <Link
              to={`/product/${product.id}`}
              style={{
                textDecoration: "none",
                color: "#3498db",
                fontWeight: "bold",
                padding: "8px",
              }}
            >
              {product.name} - {product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
