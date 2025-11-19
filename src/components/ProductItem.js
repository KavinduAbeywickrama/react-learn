import { memo } from "react";

function ProductItem({ product }) {
  console.log(`Rendering ProductItem ${product.id}`);
  return (
    <li>
      <img src={product.image} alt={product.title} />
      <h4> {product.name} </h4>
      <p>${product.price}</p>
      <h4> {product.title} </h4>
    </li>
  );
}

export default memo(ProductItem);
