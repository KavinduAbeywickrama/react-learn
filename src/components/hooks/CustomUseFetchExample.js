import UseFetch from "./UseFetch";
import ProductItem from "../ProductItem";

export default function CustomUseFetchExample() {
  const {
    data: products,
    loading,
    error,
  } = UseFetch("https://fakestoreapi.com/products");
  return (
    <div>
      <h2> Custom Hook Fetch data: UseFetch </h2>
      {loading && <p> Loading Products...</p>}
      {error && <p>Error : {error}</p>}
      {products && products.length === 0 && <p>No Products available</p>}

      {products && products.length > 0 && (
        <ul>
          {products?.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </ul>
      )}
    </div>
  );
}
